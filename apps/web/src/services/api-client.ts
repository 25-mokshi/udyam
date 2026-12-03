/**
 * NestJS REST API Client Abstraction
 *
 * When NEXT_PUBLIC_API_URL is configured (e.g. http://localhost:3001/api/v1),
 * service calls can route directly to the NestJS + PostgreSQL backend.
 * Without a live backend, services transparently return synthetic development data.
 */

export class ApiClientError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 500, code = "API_ERROR") {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  isRemoteConfigured: Boolean(process.env.NEXT_PUBLIC_API_URL),
};

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_CONFIG.baseUrl) {
    throw new ApiClientError(
      "Remote NestJS API URL is not configured; using synthetic mock adapter.",
      503,
      "MOCK_MODE"
    );
  }

  const url = `${API_CONFIG.baseUrl.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    credentials: "include",
  });

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const payload = (await response.json()) as { message?: string };
      if (payload?.message) errorMessage = payload.message;
    } catch {
      // Fallback to generic HTTP status message
    }
    throw new ApiClientError(errorMessage, response.status);
  }

  return (await response.json()) as T;
}
