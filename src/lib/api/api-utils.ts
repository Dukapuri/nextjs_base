import type { ApiFailure, ApiResponse } from "@/types/api";

export type QueryValue = string | number | boolean | null | undefined;
export type QueryParams = Record<string, QueryValue | QueryValue[]>;

export type CreateApiErrorInput = {
  code: string;
  message: string;
  details?: unknown;
  status?: number;
  requestId?: string;
};

export class ApiError extends Error {
  code: string;
  status?: number;
  details?: unknown;
  requestId?: string;

  constructor(input: CreateApiErrorInput) {
    super(input.message);
    this.name = "ApiError";
    this.code = input.code;
    this.status = input.status;
    this.details = input.details;
    this.requestId = input.requestId;
  }
}

export function createApiError(input: CreateApiErrorInput) {
  return new ApiError(input);
}

export function buildApiUrl(path: string, query?: QueryParams) {
  if (!query) {
    return path;
  }

  const searchParams = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    const values = Array.isArray(value) ? value : [value];

    values.forEach((item) => {
      if (item === null || item === undefined || item === "") {
        return;
      }

      searchParams.append(key, String(item));
    });
  });

  const queryString = searchParams.toString();
  return queryString ? `${path}?${queryString}` : path;
}

export function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (response.ok) {
    return response.data;
  }

  throw createApiError({
    code: response.error.code,
    message: response.error.message,
    details: response.error.details
  });
}

export function isApiFailure(value: unknown): value is ApiFailure {
  return typeof value === "object" && value !== null && "ok" in value && (value as ApiFailure).ok === false;
}
