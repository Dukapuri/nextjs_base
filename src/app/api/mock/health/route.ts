import { ok } from "@/server/api/response";

export function GET() {
  return ok({
    service: "next-onpremise-base",
    status: "healthy",
    checkedAt: new Date().toISOString()
  });
}
