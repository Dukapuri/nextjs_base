"use client";

import { featureFlags, type FeatureFlagKey } from "@/config/feature-flags";

export function useFeatureFlag(flag: FeatureFlagKey) {
  return featureFlags[flag];
}
