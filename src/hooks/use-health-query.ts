"use client";

import { useQuery } from "@tanstack/react-query";

import { getApi } from "@/lib/api/fetchers";
import type { ApiResponse } from "@/types/api";

type HealthPayload = {
  service: string;
  status: string;
  checkedAt: string;
};

export function useHealthQuery() {
  return useQuery({
    queryKey: ["mock", "health"],
    queryFn: () => getApi<ApiResponse<HealthPayload>>("/mock/health")
  });
}
