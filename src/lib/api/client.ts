import axios from "axios";

import { env } from "@/config/env";
import { buildApiUrl, type QueryParams, unwrapApiResponse } from "@/lib/api/api-utils";
import { ApiClientError, normalizeApiError } from "@/lib/api/errors";
import type { ApiResponse } from "@/types/api";

export type ApiRequestOptions = {
  query?: QueryParams;
  signal?: AbortSignal;
  headers?: Record<string, string>;
};

export const axiosApiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
  withCredentials: true
});

axiosApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const payload = error.response?.data;
    const requestId = error.response?.headers?.["x-request-id"];

    throw new ApiClientError({
      code: payload?.error?.code ?? `HTTP_${status ?? "ERROR"}`,
      message: payload?.error?.message ?? "API 요청에 실패했습니다.",
      details: payload?.error?.details,
      requestId,
      status
    });
  }
);

async function request<T>(method: "get" | "post" | "put" | "patch" | "delete", path: string, body?: unknown, options?: ApiRequestOptions) {
  try {
    const response = await axiosApiClient.request<ApiResponse<T>>({
      method,
      url: buildApiUrl(path, options?.query),
      data: body,
      signal: options?.signal,
      headers: options?.headers
    });

    return unwrapApiResponse(response.data);
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export const api = {
  get: <T>(path: string, options?: ApiRequestOptions) => request<T>("get", path, undefined, options),
  post: <T, TBody = unknown>(path: string, body?: TBody, options?: ApiRequestOptions) => request<T>("post", path, body, options),
  put: <T, TBody = unknown>(path: string, body?: TBody, options?: ApiRequestOptions) => request<T>("put", path, body, options),
  patch: <T, TBody = unknown>(path: string, body?: TBody, options?: ApiRequestOptions) => request<T>("patch", path, body, options),
  delete: <T>(path: string, options?: ApiRequestOptions) => request<T>("delete", path, undefined, options),
  multipart: <T>(path: string, formData: FormData, options?: ApiRequestOptions) =>
    request<T>("post", path, formData, {
      ...options,
      headers: {
        ...options?.headers,
        "Content-Type": "multipart/form-data"
      }
    })
};
