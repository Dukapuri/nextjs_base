import { describe, expect, it } from "vitest";

import { buildApiUrl, createApiError, unwrapApiResponse } from "./api-utils";

describe("buildApiUrl", () => {
  it("serializes primitive query values and skips empty values", () => {
    expect(
      buildApiUrl("/users", {
        page: 2,
        keyword: "admin",
        empty: "",
        none: undefined,
        disabled: false
      })
    ).toBe("/users?page=2&keyword=admin&disabled=false");
  });

  it("serializes array query values with repeated keys", () => {
    expect(buildApiUrl("/users", { role: ["admin", "manager"] })).toBe("/users?role=admin&role=manager");
  });
});

describe("unwrapApiResponse", () => {
  it("returns data from a successful standard API response", () => {
    expect(unwrapApiResponse({ ok: true, data: { id: 1 } })).toEqual({ id: 1 });
  });

  it("throws a normalized error from a failed standard API response", () => {
    expect(() =>
      unwrapApiResponse({
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "입력값을 확인하세요.",
          details: { field: "email" }
        }
      })
    ).toThrow("입력값을 확인하세요.");
  });
});

describe("createApiError", () => {
  it("keeps code, message, details, status, and request id", () => {
    const error = createApiError({
      code: "HTTP_500",
      message: "서버 오류",
      details: { trace: "sample" },
      status: 500,
      requestId: "req-1"
    });

    expect(error.code).toBe("HTTP_500");
    expect(error.status).toBe(500);
    expect(error.requestId).toBe("req-1");
    expect(error.details).toEqual({ trace: "sample" });
  });
});
