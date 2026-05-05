"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import type { QueryParams } from "@/lib/api/api-utils";

type UseApiQueryInput<TData> = {
  queryKey: readonly unknown[];
  path: string;
  query?: QueryParams;
  enabled?: boolean;
  options?: Omit<UseQueryOptions<TData>, "queryKey" | "queryFn" | "enabled">;
};

export function useApiQuery<TData>({ queryKey, path, query, enabled = true, options }: UseApiQueryInput<TData>) {
  return useQuery({
    queryKey,
    queryFn: ({ signal }) => api.get<TData>(path, { query, signal }),
    enabled,
    ...options
  });
}
