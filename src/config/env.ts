export const env = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
  uploadMaxSizeMb: Number(process.env.UPLOAD_MAX_SIZE_MB ?? 20)
};
