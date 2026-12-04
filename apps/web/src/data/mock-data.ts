import type {
  AssignedProject,
  BriefApplication,
  ClientBrief,
  EvidenceSubmission,
  Milestone,
  NotificationItem,
  PlatformSettings,
  PortfolioItem,
  ReviewFeedback,
  User,
  VerifiedOpportunity,
} from "@/types/udyam";

/**
 * Empty development state.
 * Real records are supplied by the connected API or created through the application.
 */
export const SYNTHETIC_USERS: User[] = [];
export const SYNTHETIC_BRIEFS: ClientBrief[] = [];
export const SYNTHETIC_APPLICATIONS: BriefApplication[] = [];
export const SYNTHETIC_PROJECTS: AssignedProject[] = [];
export const SYNTHETIC_MILESTONES: Milestone[] = [];
export const SYNTHETIC_EVIDENCE: EvidenceSubmission[] = [];
export const SYNTHETIC_REVIEWS: ReviewFeedback[] = [];
export const SYNTHETIC_PORTFOLIO: PortfolioItem[] = [];
export const SYNTHETIC_OPPORTUNITIES: VerifiedOpportunity[] = [];
export const SYNTHETIC_NOTIFICATIONS: NotificationItem[] = [];

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  reviewSlaHours: 48,
  requireClientConsentForPortfolio: true,
  allowPublicOpportunityBrowsing: true,
  minEvidenceCriteriaPassRate: 80,
  sdgReportingEnabled: false,
  apiMode: "synthetic_mock",
};
