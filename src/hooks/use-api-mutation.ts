"use client";

import { useMutation, useQueryClient, type UseMutationOptions } from "@tanstack/react-query";

import { api } from "@/lib/api/client";

type MutationMethod = "post" | "put" | "patch" | "delete" | "multipart";

type UseApiMutationInput<TData, TVariables> = {
  method: MutationMethod;
  path: string | ((variables: TVariables) => string);
  invalidateKeys?: readonly unknown[][];
  options?: UseMutationOptions<TData, Error, TVariables>;
};

export function useApiMutation<TData, TVariables = unknown>({
  method,
  path,
  invalidateKeys = [],
  options
}: UseApiMutationInput<TData, TVariables>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables) => {
      const resolvedPath = typeof path === "function" ? path(variables) : path;

      if (method === "delete") {
        return api.delete<TData>(resolvedPath);
      }

      if (method === "multipart") {
        return api.multipart<TData>(resolvedPath, variables as FormData);
      }

      return api[method]<TData, TVariables>(resolvedPath, variables);
    },
    onSuccess: async (...args) => {
      await Promise.all(invalidateKeys.map((queryKey) => queryClient.invalidateQueries({ queryKey })));
      await options?.onSuccess?.(...args);
    },
    ...options
  });
}
