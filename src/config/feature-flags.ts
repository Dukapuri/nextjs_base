export const featureFlags = {
  approvalLinePopup: true,
  mockApiCatalog: true,
  auditLog: false,
  ssoLogin: false
} as const;

export type FeatureFlagKey = keyof typeof featureFlags;
