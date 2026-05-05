export const apiEndpoints = {
  health: "/mock/health",
  resources: "/mock/resources",
  resourceDetail: (id: string) => `/mock/resources/${id}`,
  upload: "/mock/upload",
  download: "/mock/download"
} as const;

export type ApiEndpointKey = keyof typeof apiEndpoints;
