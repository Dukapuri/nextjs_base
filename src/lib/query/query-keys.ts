export const queryKeys = {
  health: () => ["mock", "health"] as const,
  resources: (params?: Record<string, unknown>) => ["mock", "resources", params ?? {}] as const,
  resource: (id: string) => ["mock", "resources", id] as const,
  approvalLines: () => ["approval-lines"] as const
};
