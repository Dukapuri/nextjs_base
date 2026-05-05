"use client";

import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { apiEndpoints } from "@/lib/api/endpoints";
import { queryKeys } from "@/lib/query/query-keys";

type HealthPayload = {
  service: string;
  status: string;
  checkedAt: string;
};

export function useHealthQuery() {
  return useQuery({
    queryKey: queryKeys.health(),
    queryFn: () => api.get<HealthPayload>(apiEndpoints.health)
  });
}
