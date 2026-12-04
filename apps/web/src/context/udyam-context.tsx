"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { udyamService } from "@/services/udyam-service";
import type {
  AcceptanceCriterion,
  AccountStatus,
  ApplicationStatus,
  AssignedProject,
  AuthSession,
  BriefApplication,
  BriefDifficulty,
  BriefStatus,
  ClientBrief,
  ConsentStatus,
  EvidenceSubmission,
  EvidenceType,
  Milestone,
  MilestoneStatus,
  NotificationItem,
  PlatformSettings,
  PortfolioItem,
  ReviewDecision,
  ReviewFeedback,
  User,
  UserRole,
  VerifiedOpportunity,
} from "@/types/udyam";

interface CreateBriefInput {
  title: string;
  clientName: string;
  sector: string;
  categoryTag: string;
  summary: string;
  scope: string;
  difficulty: BriefDifficulty;
  durationWeeks: number;
  skillsRequired: string[];
  deliverables: string[];
  acceptanceCriteria: string[];
  spotsTotal: number;
  stipendOrCredit: string;
  deadline: string;
  status: BriefStatus;
}

interface SubmitEvidenceInput {
  projectId: string;
  milestoneId: string;
  briefId: string;
  title: string;
  summary: string;
  type: EvidenceType;
  urlOrFileName: string;
  fileSizeLabel?: string;
  checkedCriteriaIds: string[];
}

interface SubmitReviewInput {
  evidenceId: string;
  decision: ReviewDecision;
  score: number;
  strengths: string;
  improvements: string;
  criteriaMetIds: string[];
}

interface CreateMilestoneInput {
  projectId: string;
  title: string;
  description: string;
  dueDate: string;
  weightPercent: number;
  acceptanceCriteriaIds: string[];
}

interface RegisterPreviewInput {
  name: string;
  email: string;
  organization: string;
  role: UserRole;
}

interface UdyamContextValue {
  isLoading: boolean;
  error: string | null;
  dataSource: "synthetic-mock" | "nestjs-api";
  session: AuthSession | null;
  users: User[];
  briefs: ClientBrief[];
  applications: BriefApplication[];
  projects: AssignedProject[];
  milestones: Milestone[];
  evidence: EvidenceSubmission[];
  reviews: ReviewFeedback[];
  portfolio: PortfolioItem[];
  opportunities: VerifiedOpportunity[];
  notifications: NotificationItem[];
  settings: PlatformSettings;
  activeUser: User;
  // Session & role switching (frontend preview)
  signInDemoRole: (role: UserRole) => void;
  signInWithEmailPreview: (email: string, role?: UserRole) => { ok: boolean; message: string };
  registerPreviewUser: (input: RegisterPreviewInput) => { ok: boolean; message: string };
  signOut: () => void;
  // Participant actions
  applyToBrief: (briefId: string, motivationNote: string) => { ok: boolean; message: string };
  updateParticipantMilestoneStatus: (
    milestoneId: string,
    nextStatus: Extract<MilestoneStatus, "not_started" | "in_progress">
  ) => { ok: boolean; message: string };
  submitEvidence: (input: SubmitEvidenceInput) => { ok: boolean; message: string };
  updatePortfolioConsent: (
    portfolioId: string,
    consentStatus: ConsentStatus,
    isPubliclyVisible: boolean
  ) => { ok: boolean; message: string };
  toggleBookmarkOpportunity: (opportunityId: string) => void;
  // Operator actions
  createBrief: (input: CreateBriefInput) => ClientBrief;
  updateBriefStatus: (briefId: string, status: BriefStatus) => void;
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
  createMilestone: (input: CreateMilestoneInput) => void;
  // Reviewer actions
  submitReviewDecision: (input: SubmitReviewInput) => { ok: boolean; message: string };
  // Admin actions
  updateUserRole: (userId: string, role: UserRole) => void;
  updateUserStatus: (userId: string, status: AccountStatus) => void;
  inviteUser: (input: { name: string; email: string; organization: string; role: UserRole }) => void;
  updatePlatformSettings: (patch: Partial<PlatformSettings>) => void;
  // Notifications & lifecycle
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  reloadBootstrap: () => Promise<void>;
}

const UdyamContext = createContext<UdyamContextValue | null>(null);

const SESSION_STORAGE_KEY = "udyam_preview_role_v1";

function recalculateProjectProgress(projectId: string, allMilestones: Milestone[]): number {
  const projectMilestones = allMilestones.filter((m) => m.projectId === projectId);
  if (projectMilestones.length === 0) return 0;
  const totalWeight = projectMilestones.reduce((acc, m) => acc + m.weightPercent, 0);
  if (totalWeight <= 0) {
    const approvedCount = projectMilestones.filter((m) => m.status === "approved").length;
    return Math.round((approvedCount / projectMilestones.length) * 100);
  }
  const earned = projectMilestones.reduce((acc, m) => {
    if (m.status === "approved") return acc + m.weightPercent;
    if (m.status === "submitted") return acc + m.weightPercent * 0.65;
    if (m.status === "in_progress" || m.status === "revision_requested") {
      return acc + m.weightPercent * 0.25;
    }
    return acc;
  }, 0);
  return Math.min(100, Math.round((earned / totalWeight) * 100));
}

export function UdyamProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<"synthetic-mock" | "nestjs-api">("synthetic-mock");

  const [users, setUsers] = useState<User[]>([]);
  const [briefs, setBriefs] = useState<ClientBrief[]>([]);
  const [applications, setApplications] = useState<BriefApplication[]>([]);
  const [projects, setProjects] = useState<AssignedProject[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [evidence, setEvidence] = useState<EvidenceSubmission[]>([]);
  const [reviews, setReviews] = useState<ReviewFeedback[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [opportunities, setOpportunities] = useState<VerifiedOpportunity[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [settings, setSettings] = useState<PlatformSettings>({
    reviewSlaHours: 48,
    requireClientConsentForPortfolio: true,
    allowPublicOpportunityBrowsing: true,
    minEvidenceCriteriaPassRate: 80,
    impactTaggingEnabled: true,
    apiMode: "synthetic_mock",
  });
  const [session, setSession] = useState<AuthSession | null>(null);

  const reloadBootstrap = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await udyamService.fetchBootstrapState();
      setDataSource(response.source);
      setUsers(response.data.users);
      setBriefs(response.data.briefs);
      setApplications(response.data.applications);
      setProjects(response.data.projects);
      setMilestones(response.data.milestones);
      setEvidence(response.data.evidence);
      setReviews(response.data.reviews);
      setPortfolio(response.data.portfolio);
      setOpportunities(response.data.opportunities);
      setNotifications(response.data.notifications);
      setSettings(response.data.settings);

      let storedRole: UserRole = "participant";
      if (typeof window !== "undefined") {
        const saved = window.localStorage.getItem(SESSION_STORAGE_KEY) as UserRole | null;
        if (saved && ["participant", "operator", "reviewer", "admin"].includes(saved)) {
          storedRole = saved;
        }
      }
      const matchedUser =
        response.data.users.find((u) => u.role === storedRole) ?? response.data.users[0];
      if (matchedUser) {
        setSession({
          user: matchedUser,
          isPreviewSession: true,
          signedInAt: new Date().toISOString(),
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to initialize UDYAM workspace data.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadBootstrap();
  }, [reloadBootstrap]);

  const activeUser: User = useMemo(() => {
    if (session?.user) {
      return users.find((u) => u.id === session.user.id) ?? session.user;
    }
    return (
      users[0] ?? {
        id: "usr-part-01",
        name: "Aarav Deshmukh",
        email: "aarav.deshmukh@example.edu",
        role: "participant",
        organization: "Pune Institute of Applied Technology",
        title: "Participant Fellow",
        avatarInitials: "AD",
        skills: ["TypeScript", "React"],
        status: "active",
        focusArea: "Product & Delivery",
        joinedAt: "2026-09-14",
        bio: "",
      }
    );
  }, [session, users]);

  const persistRole = (role: UserRole) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SESSION_STORAGE_KEY, role);
    }
  };

  const signInDemoRole = useCallback(
    (role: UserRole) => {
      const targetUser = users.find((u) => u.role === role) ?? users[0];
      if (!targetUser) return;
      persistRole(role);
      setSession({
        user: targetUser,
        isPreviewSession: true,
        signedInAt: new Date().toISOString(),
      });
    },
    [users]
  );

  const signInWithEmailPreview = useCallback(
    (email: string, preferredRole?: UserRole) => {
      const normalized = email.trim().toLowerCase();
      const byEmail = users.find((u) => u.email.toLowerCase() === normalized);
      const fallbackByRole = preferredRole
        ? users.find((u) => u.role === preferredRole)
        : users[0];
      const chosen = byEmail ?? fallbackByRole;
      if (!chosen) {
        return { ok: false, message: "No demo profile available to preview." };
      }
      persistRole(chosen.role);
      setSession({
        user: chosen,
        isPreviewSession: true,
        signedInAt: new Date().toISOString(),
      });
      return {
        ok: true,
        message: `Signed into frontend preview as ${chosen.name} (${chosen.role}).`,
      };
    },
    [users]
  );

  const registerPreviewUser = useCallback((input: RegisterPreviewInput) => {
    const initials = input.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim(),
      role: input.role,
      organization: input.organization.trim() || "Independent Learner",
      title:
        input.role === "participant"
          ? "UDYAM Participant"
          : input.role === "operator"
          ? "Delivery Operator"
          : input.role === "reviewer"
          ? "Quality Reviewer"
          : "Platform Administrator",
      avatarInitials: initials || "UD",
      skills: ["Communication", "Problem Solving"],
      status: "active",
      focusArea: "Applied Skill Delivery",
      joinedAt: new Date().toISOString().slice(0, 10),
      bio: "Created in frontend demonstration preview.",
    };

    setUsers((prev) => [newUser, ...prev]);
    persistRole(newUser.role);
    setSession({
      user: newUser,
      isPreviewSession: true,
      signedInAt: new Date().toISOString(),
    });
    return {
      ok: true,
      message: "Frontend preview account created. Live account persistence will connect to NestJS.",
    };
  }, []);

  const signOut = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    setSession(null);
  }, []);

  const applyToBrief = useCallback(
    (briefId: string, motivationNote: string) => {
      const targetBrief = briefs.find((b) => b.id === briefId);
      if (!targetBrief) {
        return { ok: false, message: "Brief not found." };
      }
      if (targetBrief.status !== "open" && targetBrief.status !== "in_progress") {
        return { ok: false, message: "This brief is not currently accepting applications." };
      }
      const alreadyApplied = applications.some(
        (a) => a.briefId === briefId && a.participantId === activeUser.id
      );
      if (alreadyApplied) {
        return { ok: false, message: "You have already applied to this client brief." };
      }

      const newApp: BriefApplication = {
        id: `app-${Date.now()}`,
        briefId,
        participantId: activeUser.id,
        participantName: activeUser.name,
        participantOrg: activeUser.organization,
        motivationNote: motivationNote.trim(),
        relevantSkills: activeUser.skills.slice(0, 3),
        status: "pending",
        submittedAt: new Date().toISOString().slice(0, 10),
      };
      setApplications((prev) => [newApp, ...prev]);
      setNotifications((prev) => [
        {
          id: `ntf-${Date.now()}`,
          roleTarget: "operator",
          title: "New Brief Application",
          message: `${activeUser.name} applied for ${targetBrief.title}.`,
          timestamp: "Just now",
          read: false,
          href: "/operator/assignments",
        },
        ...prev,
      ]);
      return { ok: true, message: "Application submitted to the delivery operator." };
    },
    [activeUser, applications, briefs]
  );

  const updateParticipantMilestoneStatus = useCallback(
    (milestoneId: string, nextStatus: Extract<MilestoneStatus, "not_started" | "in_progress">) => {
      const target = milestones.find((m) => m.id === milestoneId);
      if (!target) return { ok: false, message: "Milestone not found." };
      if (target.status === "approved") {
        return { ok: false, message: "Approved milestones are locked by reviewer sign-off." };
      }
      if (target.status === "submitted") {
        return { ok: false, message: "Milestone is currently awaiting reviewer evaluation." };
      }

      const updated = milestones.map((m) =>
        m.id === milestoneId ? { ...m, status: nextStatus } : m
      );
      setMilestones(updated);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === target.projectId
            ? { ...p, progressPercent: recalculateProjectProgress(p.id, updated) }
            : p
        )
      );
      return { ok: true, message: `Milestone marked as ${nextStatus.replace("_", " ")}.` };
    },
    [milestones]
  );

  const submitEvidence = useCallback(
    (input: SubmitEvidenceInput) => {
      const targetMilestone = milestones.find((m) => m.id === input.milestoneId);
      if (!targetMilestone) {
        return { ok: false, message: "Selected milestone does not exist." };
      }
      const newEvidence: EvidenceSubmission = {
        id: `evd-${Date.now()}`,
        projectId: input.projectId,
        milestoneId: input.milestoneId,
        briefId: input.briefId,
        participantId: activeUser.id,
        participantName: activeUser.name,
        title: input.title.trim(),
        summary: input.summary.trim(),
        type: input.type,
        urlOrFileName: input.urlOrFileName.trim(),
        fileSizeLabel: input.fileSizeLabel,
        checkedCriteriaIds: input.checkedCriteriaIds,
        status: "pending_review",
        submittedAt: new Date().toISOString(),
      };

      const nextMilestones = milestones.map((m) =>
        m.id === input.milestoneId ? { ...m, status: "submitted" as const } : m
      );
      setEvidence((prev) => [newEvidence, ...prev]);
      setMilestones(nextMilestones);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === input.projectId
            ? {
                ...p,
                status: "in_review",
                progressPercent: recalculateProjectProgress(p.id, nextMilestones),
              }
            : p
        )
      );
      setNotifications((prev) => [
        {
          id: `ntf-${Date.now()}`,
          roleTarget: "reviewer",
          title: "Evidence Ready for Review",
          message: `${activeUser.name} submitted "${input.title.trim()}".`,
          timestamp: "Just now",
          read: false,
          href: "/reviewer/queue",
        },
        ...prev,
      ]);
      return { ok: true, message: "Evidence submitted and queued for reviewer evaluation." };
    },
    [activeUser, milestones]
  );

  const updatePortfolioConsent = useCallback(
    (portfolioId: string, consentStatus: ConsentStatus, isPubliclyVisible: boolean) => {
      if (settings.requireClientConsentForPortfolio && isPubliclyVisible && consentStatus !== "granted") {
        return {
          ok: false,
          message: "Client & reviewer consent must be granted before publishing to your public portfolio.",
        };
      }
      setPortfolio((prev) =>
        prev.map((item) =>
          item.id === portfolioId
            ? {
                ...item,
                consentStatus,
                isPubliclyVisible: consentStatus === "granted" ? isPubliclyVisible : false,
                consentUpdatedAt: new Date().toISOString().slice(0, 10),
              }
            : item
        )
      );
      return { ok: true, message: "Portfolio consent and visibility updated." };
    },
    [settings.requireClientConsentForPortfolio]
  );

  const toggleBookmarkOpportunity = useCallback((opportunityId: string) => {
    setOpportunities((prev) =>
      prev.map((opp) =>
        opp.id === opportunityId ? { ...opp, isBookmarked: !opp.isBookmarked } : opp
      )
    );
  }, []);

  const createBrief = useCallback(
    (input: CreateBriefInput) => {
      const id = `brf-${Date.now()}`;
      const code = `UDY-2026-${String(briefs.length + 25).padStart(3, "0")}`;
      const acceptanceCriteria: AcceptanceCriterion[] = input.acceptanceCriteria
        .filter((c) => c.trim().length > 0)
        .map((label, index) => ({
          id: `ac-${id}-${index + 1}`,
          label: label.trim(),
          required: true,
        }));

      const newBrief: ClientBrief = {
        id,
        code,
        title: input.title.trim(),
        clientName: input.clientName.trim(),
        sector: input.sector.trim(),
        categoryTag: input.categoryTag.trim(),
        summary: input.summary.trim(),
        scope: input.scope.trim(),
        difficulty: input.difficulty,
        durationWeeks: input.durationWeeks,
        skillsRequired: input.skillsRequired,
        deliverables: input.deliverables,
        acceptanceCriteria,
        status: input.status,
        operatorId: activeUser.id,
        spotsTotal: input.spotsTotal,
        spotsFilled: 0,
        stipendOrCredit: input.stipendOrCredit.trim(),
        deadline: input.deadline,
        createdAt: new Date().toISOString().slice(0, 10),
        isSyntheticSample: true,
      };
      setBriefs((prev) => [newBrief, ...prev]);
      return newBrief;
    },
    [activeUser.id, briefs.length]
  );

  const updateBriefStatus = useCallback((briefId: string, status: BriefStatus) => {
    setBriefs((prev) => prev.map((b) => (b.id === briefId ? { ...b, status } : b)));
  }, []);

  const updateApplicationStatus = useCallback(
    (applicationId: string, status: ApplicationStatus) => {
      const targetApp = applications.find((a) => a.id === applicationId);
      setApplications((prev) =>
        prev.map((a) => (a.id === applicationId ? { ...a, status } : a))
      );

      if (!targetApp || status !== "assigned") return;

      const targetBrief = briefs.find((b) => b.id === targetApp.briefId);
      if (!targetBrief) return;

      setBriefs((prev) =>
        prev.map((b) =>
          b.id === targetBrief.id
            ? {
                ...b,
                status: "in_progress",
                spotsFilled: Math.min(b.spotsTotal, b.spotsFilled + 1),
              }
            : b
        )
      );

      const existingProject = projects.find((p) => p.briefId === targetBrief.id);
      if (existingProject) {
        if (!existingProject.participantIds.includes(targetApp.participantId)) {
          setProjects((prev) =>
            prev.map((p) =>
              p.id === existingProject.id
                ? { ...p, participantIds: [...p.participantIds, targetApp.participantId] }
                : p
            )
          );
        }
      } else {
        const newProjectId = `prj-${Date.now()}`;
        const newProject: AssignedProject = {
          id: newProjectId,
          briefId: targetBrief.id,
          title: targetBrief.title,
          clientName: targetBrief.clientName,
          participantIds: [targetApp.participantId],
          operatorId: activeUser.id,
          reviewerId: "usr-rev-01",
          status: "active",
          startedAt: new Date().toISOString().slice(0, 10),
          targetCompletionDate: targetBrief.deadline,
          progressPercent: 0,
        };
        const starterMilestones: Milestone[] = [
          {
            id: `ms-${Date.now()}-1`,
            projectId: newProjectId,
            order: 1,
            title: "Discovery & Acceptance Criteria Plan",
            description: "Confirm scope, architecture notes, and milestone schedule with operator.",
            dueDate: targetBrief.deadline,
            status: "not_started",
            acceptanceCriteriaIds: targetBrief.acceptanceCriteria.slice(0, 2).map((c) => c.id),
            weightPercent: 40,
          },
          {
            id: `ms-${Date.now()}-2`,
            projectId: newProjectId,
            order: 2,
            title: "Core Deliverable Implementation & Proof",
            description: "Deliver core brief artifact and submit verifiable evidence for review.",
            dueDate: targetBrief.deadline,
            status: "not_started",
            acceptanceCriteriaIds: targetBrief.acceptanceCriteria.map((c) => c.id),
            weightPercent: 60,
          },
        ];
        setProjects((prev) => [newProject, ...prev]);
        setMilestones((prev) => [...prev, ...starterMilestones]);
      }

      setNotifications((prev) => [
        {
          id: `ntf-${Date.now()}`,
          roleTarget: "participant",
          title: "Project Assignment Confirmed",
          message: `You were assigned to "${targetBrief.title}". Milestones are ready.`,
          timestamp: "Just now",
          read: false,
          href: "/participant/projects",
        },
        ...prev,
      ]);
    },
    [activeUser.id, applications, briefs, projects]
  );

  const createMilestone = useCallback(
    (input: CreateMilestoneInput) => {
      const existingForProject = milestones.filter((m) => m.projectId === input.projectId);
      const newMilestone: Milestone = {
        id: `ms-${Date.now()}`,
        projectId: input.projectId,
        order: existingForProject.length + 1,
        title: input.title.trim(),
        description: input.description.trim(),
        dueDate: input.dueDate,
        status: "not_started",
        acceptanceCriteriaIds: input.acceptanceCriteriaIds,
        weightPercent: input.weightPercent,
      };
      const updated = [...milestones, newMilestone];
      setMilestones(updated);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === input.projectId
            ? { ...p, progressPercent: recalculateProjectProgress(p.id, updated) }
            : p
        )
      );
    },
    [milestones]
  );

  const submitReviewDecision = useCallback(
    (input: SubmitReviewInput) => {
      const targetEvidence = evidence.find((e) => e.id === input.evidenceId);
      if (!targetEvidence) {
        return { ok: false, message: "Evidence submission not found." };
      }

      const nowIso = new Date().toISOString();
      const feedback: ReviewFeedback = {
        id: `rev-${Date.now()}`,
        evidenceId: targetEvidence.id,
        projectId: targetEvidence.projectId,
        milestoneId: targetEvidence.milestoneId,
        reviewerId: activeUser.id,
        reviewerName: activeUser.name,
        decision: input.decision,
        score: input.score,
        strengths: input.strengths.trim(),
        improvements: input.improvements.trim(),
        criteriaMetIds: input.criteriaMetIds,
        createdAt: nowIso,
      };

      const nextEvidenceStatus =
        input.decision === "approved" ? ("approved" as const) : ("revision_requested" as const);
      const nextMilestoneStatus =
        input.decision === "approved" ? ("approved" as const) : ("revision_requested" as const);

      const nextMilestones = milestones.map((m) =>
        m.id === targetEvidence.milestoneId ? { ...m, status: nextMilestoneStatus } : m
      );

      setReviews((prev) => [feedback, ...prev]);
      setEvidence((prev) =>
        prev.map((e) =>
          e.id === targetEvidence.id
            ? {
                ...e,
                status: nextEvidenceStatus,
                reviewerId: activeUser.id,
                reviewedAt: nowIso,
              }
            : e
        )
      );
      setMilestones(nextMilestones);

      setProjects((prev) =>
        prev.map((p) => {
          if (p.id !== targetEvidence.projectId) return p;
          const progressPercent = recalculateProjectProgress(p.id, nextMilestones);
          return {
            ...p,
            progressPercent,
            status: progressPercent === 100 ? "completed" : "active",
          };
        })
      );

      if (input.decision === "approved") {
        const brief = briefs.find((b) => b.id === targetEvidence.briefId);
        const alreadyInPortfolio = portfolio.some((p) => p.evidenceId === targetEvidence.id);
        if (!alreadyInPortfolio && brief) {
          const newPortfolioItem: PortfolioItem = {
            id: `prt-${Date.now()}`,
            participantId: targetEvidence.participantId,
            briefId: brief.id,
            evidenceId: targetEvidence.id,
            title: targetEvidence.title,
            clientName: brief.clientName,
            sector: `${brief.sector} · ${brief.categoryTag.split("·")[0].trim()}`,
            outcomeSummary: targetEvidence.summary,
            verifiedSkills: brief.skillsRequired,
            reviewerBadge: `Verified by ${activeUser.name} · Score ${input.score}/100`,
            consentStatus: settings.requireClientConsentForPortfolio
              ? "pending_consent"
              : "granted",
            consentUpdatedAt: nowIso.slice(0, 10),
            isPubliclyVisible: !settings.requireClientConsentForPortfolio,
            artifactUrl: targetEvidence.urlOrFileName,
            completedAt: nowIso.slice(0, 10),
          };
          setPortfolio((prev) => [newPortfolioItem, ...prev]);
        }
      }

      setNotifications((prev) => [
        {
          id: `ntf-${Date.now()}`,
          roleTarget: "participant",
          title:
            input.decision === "approved"
              ? "Evidence Approved for Portfolio"
              : "Revision Requested on Evidence",
          message: `${activeUser.name} reviewed "${targetEvidence.title}" (Score ${input.score}/100).`,
          timestamp: "Just now",
          read: false,
          href: input.decision === "approved" ? "/participant/portfolio" : "/participant/feedback",
        },
        ...prev,
      ]);

      return {
        ok: true,
        message:
          input.decision === "approved"
            ? "Submission approved. Eligible to enter participant portfolio upon consent."
            : "Revision requested. Participant has been notified with feedback.",
      };
    },
    [activeUser, briefs, evidence, milestones, portfolio, settings.requireClientConsentForPortfolio]
  );

  const updateUserRole = useCallback((userId: string, role: UserRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
  }, []);

  const updateUserStatus = useCallback((userId: string, status: AccountStatus) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status } : u)));
  }, []);

  const inviteUser = useCallback(
    (input: { name: string; email: string; organization: string; role: UserRole }) => {
      const initials = input.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? "")
        .join("");

      const newUser: User = {
        id: `usr-${Date.now()}`,
        name: input.name.trim(),
        email: input.email.trim(),
        organization: input.organization.trim() || "UDYAM Partner Network",
        role: input.role,
        title: `Invited ${input.role}`,
        avatarInitials: initials || "UD",
        skills: ["Onboarding"],
        status: "invited",
        focusArea: "General Delivery",
        joinedAt: new Date().toISOString().slice(0, 10),
        bio: "Invited via Administrator workspace.",
      };
      setUsers((prev) => [newUser, ...prev]);
    },
    []
  );

  const updatePlatformSettings = useCallback((patch: Partial<PlatformSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const value: UdyamContextValue = {
    isLoading,
    error,
    dataSource,
    session,
    users,
    briefs,
    applications,
    projects,
    milestones,
    evidence,
    reviews,
    portfolio,
    opportunities,
    notifications,
    settings,
    activeUser,
    signInDemoRole,
    signInWithEmailPreview,
    registerPreviewUser,
    signOut,
    applyToBrief,
    updateParticipantMilestoneStatus,
    submitEvidence,
    updatePortfolioConsent,
    toggleBookmarkOpportunity,
    createBrief,
    updateBriefStatus,
    updateApplicationStatus,
    createMilestone,
    submitReviewDecision,
    updateUserRole,
    updateUserStatus,
    inviteUser,
    updatePlatformSettings,
    markNotificationRead,
    markAllNotificationsRead,
    reloadBootstrap,
  };

  return <UdyamContext.Provider value={value}>{children}</UdyamContext.Provider>;
}

export function useUdyam() {
  const ctx = useContext(UdyamContext);
  if (!ctx) {
    throw new Error("useUdyam must be used within UdyamProvider.");
  }
  return ctx;
}
