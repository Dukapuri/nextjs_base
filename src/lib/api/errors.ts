import type { ApiErrorShape } from "@/types/api";

export class ApiClientError extends Error {
  code: string;
  status?: number;
  details?: unknown;
  requestId?: string;

  constructor(error: ApiErrorShape) {
    super(error.message);
    this.name = "ApiClientError";
    this.code = error.code;
    this.status = error.status;
    this.details = error.details;
    this.requestId = error.requestId;
  }
}

export function normalizeApiError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (typeof error === "object" && error !== null && "message" in error) {
    return new ApiClientError({
      code: "CLIENT_ERROR",
      message: String((error as { message: unknown }).message)
    });
  }

  return new ApiClientError({
    code: "UNKNOWN_ERROR",
    message: "알 수 없는 오류가 발생했습니다."
  });
}
