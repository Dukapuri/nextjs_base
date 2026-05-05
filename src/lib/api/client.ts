import axios from "axios";

import { env } from "@/config/env";
import { ApiClientError } from "@/lib/api/errors";

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
  withCredentials: true
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const payload = error.response?.data;

    throw new ApiClientError({
      code: payload?.error?.code ?? `HTTP_${status ?? "ERROR"}`,
      message: payload?.error?.message ?? "API 요청에 실패했습니다.",
      details: payload?.error?.details,
      status
    });
  }
);
