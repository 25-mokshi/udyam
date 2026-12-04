export type UserRole = "participant" | "operator" | "reviewer" | "admin";

export type AccountStatus = "active" | "invited" | "suspended";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  title: string;
  avatarInitials: string;
  skills: string[];
  status: AccountStatus;
  focusArea: string;
  joinedAt: string;
  bio: string;
}

export type BriefStatus = "draft" | "open" | "in_progress" | "completed" | "archived";
export type BriefDifficulty = "foundational" | "intermediate" | "advanced";

export interface AcceptanceCriterion {
  id: string;
  label: string;
  required: boolean;
}

export interface ClientBrief {
  id: string;
  code: string;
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
  acceptanceCriteria: AcceptanceCriterion[];
  status: BriefStatus;
  operatorId: string;
  spotsTotal: number;
  spotsFilled: number;
  stipendOrCredit: string;
  deadline: string;
  createdAt: string;
  isSyntheticSample: true;
}

export type ApplicationStatus = "pending" | "shortlisted" | "assigned" | "declined";

export interface BriefApplication {
  id: string;
  briefId: string;
  participantId: string;
  participantName: string;
  participantOrg: string;
  motivationNote: string;
  relevantSkills: string[];
  status: ApplicationStatus;
  submittedAt: string;
}

export type MilestoneStatus =
  | "not_started"
  | "in_progress"
  | "submitted"
  | "revision_requested"
  | "approved";

export interface Milestone {
  id: string;
  projectId: string;
  order: number;
  title: string;
  description: string;
  dueDate: string;
  status: MilestoneStatus;
  acceptanceCriteriaIds: string[];
  weightPercent: number;
}

export type ProjectStatus = "onboarding" | "active" | "in_review" | "completed";

export interface AssignedProject {
  id: string;
  briefId: string;
  title: string;
  clientName: string;
  participantIds: string[];
  operatorId: string;
  reviewerId: string;
  status: ProjectStatus;
  startedAt: string;
  targetCompletionDate: string;
  progressPercent: number;
}

export type EvidenceType = "repository_link" | "live_demo" | "document" | "design_file";
export type EvidenceStatus = "pending_review" | "approved" | "revision_requested";

export interface EvidenceSubmission {
  id: string;
  projectId: string;
  milestoneId: string;
  briefId: string;
  participantId: string;
  participantName: string;
  title: string;
  summary: string;
  type: EvidenceType;
  urlOrFileName: string;
  fileSizeLabel?: string;
  checkedCriteriaIds: string[];
  status: EvidenceStatus;
  submittedAt: string;
  reviewerId?: string;
  reviewedAt?: string;
}

export type ReviewDecision = "approved" | "revision_requested";

export interface ReviewFeedback {
  id: string;
  evidenceId: string;
  projectId: string;
  milestoneId: string;
  reviewerId: string;
  reviewerName: string;
  decision: ReviewDecision;
  score: number;
  strengths: string;
  improvements: string;
  criteriaMetIds: string[];
  createdAt: string;
}

export type ConsentStatus = "pending_consent" | "granted" | "restricted";

export interface PortfolioItem {
  id: string;
  participantId: string;
  briefId: string;
  evidenceId: string;
  title: string;
  clientName: string;
  sector: string;
  outcomeSummary: string;
  verifiedSkills: string[];
  reviewerBadge: string;
  consentStatus: ConsentStatus;
  consentUpdatedAt: string;
  isPubliclyVisible: boolean;
  artifactUrl: string;
  completedAt: string;
}

export type OpportunityType = "Apprenticeship" | "Paid Micro-Contract" | "Fellowship" | "Placement Interview";

export interface VerifiedOpportunity {
  id: string;
  title: string;
  organization: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  type: OpportunityType;
  trackLabel: string;
  compensation: string;
  requiredProofCount: number;
  skills: string[];
  summary: string;
  deadline: string;
  verifiedPartner: boolean;
  isBookmarked?: boolean;
  isSyntheticSample: true;
}

export interface NotificationItem {
  id: string;
  roleTarget: UserRole | "all";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  href: string;
}

export interface PlatformSettings {
  reviewSlaHours: number;
  requireClientConsentForPortfolio: boolean;
  allowPublicOpportunityBrowsing: boolean;
  minEvidenceCriteriaPassRate: number;
  impactTaggingEnabled: boolean;
  apiMode: "synthetic_mock" | "nestjs_rest";
}

export interface AuthSession {
  user: User;
  isPreviewSession: boolean;
  signedInAt: string;
}

export interface ApiResponse<T> {
  data: T;
  source: "synthetic-mock" | "nestjs-api";
  timestamp: string;
}
