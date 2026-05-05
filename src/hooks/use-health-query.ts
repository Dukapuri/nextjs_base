"use client";

import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";

type HealthPayload = {
  service: string;
  status: string;
  checkedAt: string;
};

export function useHealthQuery() {
  return useQuery({
    queryKey: ["mock", "health"],
    queryFn: () => api.get<HealthPayload>("/mock/health")
  });
}
