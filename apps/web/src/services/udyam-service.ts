import {
  DEFAULT_PLATFORM_SETTINGS,
  SYNTHETIC_APPLICATIONS,
  SYNTHETIC_BRIEFS,
  SYNTHETIC_EVIDENCE,
  SYNTHETIC_MILESTONES,
  SYNTHETIC_NOTIFICATIONS,
  SYNTHETIC_OPPORTUNITIES,
  SYNTHETIC_PORTFOLIO,
  SYNTHETIC_PROJECTS,
  SYNTHETIC_REVIEWS,
  SYNTHETIC_USERS,
} from "@/data/mock-data";
import type {
  ApiResponse,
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
import { API_CONFIG, apiRequest } from "./api-client";

export interface UdyamBootstrapPayload {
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
}

function wrapMock<T>(data: T): ApiResponse<T> {
  return {
    data,
    source: "synthetic-mock",
    timestamp: new Date().toISOString(),
  };
}

/**
 * Service layer designed to mirror future NestJS REST resource endpoints:
 * - GET /briefs, POST /briefs, PATCH /briefs/:id
 * - GET /projects, PATCH /milestones/:id/status
 * - POST /evidence, POST /reviews
 * - PATCH /portfolio/:id/consent
 * - GET /opportunities
 * - GET /admin/users, PATCH /admin/users/:id, PATCH /admin/settings
 */
export const udyamService = {
  async fetchBootstrapState(): Promise<ApiResponse<UdyamBootstrapPayload>> {
    if (API_CONFIG.isRemoteConfigured) {
      const data = await apiRequest<UdyamBootstrapPayload>("/bootstrap");
      return {
        data,
        source: "nestjs-api",
        timestamp: new Date().toISOString(),
      };
    }

    return wrapMock({
      users: structuredClone(SYNTHETIC_USERS),
      briefs: structuredClone(SYNTHETIC_BRIEFS),
      applications: structuredClone(SYNTHETIC_APPLICATIONS),
      projects: structuredClone(SYNTHETIC_PROJECTS),
      milestones: structuredClone(SYNTHETIC_MILESTONES),
      evidence: structuredClone(SYNTHETIC_EVIDENCE),
      reviews: structuredClone(SYNTHETIC_REVIEWS),
      portfolio: structuredClone(SYNTHETIC_PORTFOLIO),
      opportunities: structuredClone(SYNTHETIC_OPPORTUNITIES),
      notifications: structuredClone(SYNTHETIC_NOTIFICATIONS),
      settings: structuredClone(DEFAULT_PLATFORM_SETTINGS),
    });
  },

  async listPublicOpportunities(): Promise<ApiResponse<VerifiedOpportunity[]>> {
    if (API_CONFIG.isRemoteConfigured) {
      const data = await apiRequest<VerifiedOpportunity[]>("/opportunities");
      return { data, source: "nestjs-api", timestamp: new Date().toISOString() };
    }
    return wrapMock(structuredClone(SYNTHETIC_OPPORTUNITIES));
  },

  async listPublicBriefs(): Promise<ApiResponse<ClientBrief[]>> {
    if (API_CONFIG.isRemoteConfigured) {
      const data = await apiRequest<ClientBrief[]>("/briefs?visibility=public");
      return { data, source: "nestjs-api", timestamp: new Date().toISOString() };
    }
    return wrapMock(structuredClone(SYNTHETIC_BRIEFS));
  },

  async getBriefById(id: string): Promise<ApiResponse<ClientBrief | null>> {
    if (API_CONFIG.isRemoteConfigured) {
      const data = await apiRequest<ClientBrief>(`/briefs/${id}`);
      return { data, source: "nestjs-api", timestamp: new Date().toISOString() };
    }
    const found = SYNTHETIC_BRIEFS.find((b) => b.id === id) ?? null;
    return wrapMock(found ? structuredClone(found) : null);
  },

  async getOpportunityById(id: string): Promise<ApiResponse<VerifiedOpportunity | null>> {
    if (API_CONFIG.isRemoteConfigured) {
      const data = await apiRequest<VerifiedOpportunity>(`/opportunities/${id}`);
      return { data, source: "nestjs-api", timestamp: new Date().toISOString() };
    }
    const found = SYNTHETIC_OPPORTUNITIES.find((o) => o.id === id) ?? null;
    return wrapMock(found ? structuredClone(found) : null);
  },
};
