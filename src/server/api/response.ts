import { NextResponse } from "next/server";

import type { ApiFailure, ApiSuccess } from "@/types/api";

export function ok<T>(data: T, message?: string) {
  const body: ApiSuccess<T> = { ok: true, data, message };
  return NextResponse.json(body);
}

export function fail(code: string, message: string, status = 400, details?: unknown) {
  const body: ApiFailure = {
    ok: false,
    error: { code, message, details }
  };

  return NextResponse.json(body, { status });
}
