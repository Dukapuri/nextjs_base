"use client";

import { useHealthQuery } from "@/hooks/use-health-query";

export function HealthCard() {
  const { data, isLoading, error } = useHealthQuery();
  const health = data?.ok ? data.data : null;

  return (
    <section className="panel health-panel">
      <div>
        <p className="eyebrow">Mock Server API</p>
        <h2>Health Check</h2>
      </div>
      {isLoading ? <p>API 상태 확인 중...</p> : null}
      {error ? <p className="danger">API 호출 실패: {error.message}</p> : null}
      {health ? (
        <div className="health-grid">
          <span>service</span>
          <strong>{health.service}</strong>
          <span>status</span>
          <strong>{health.status}</strong>
          <span>checked</span>
          <strong>{new Date(health.checkedAt).toLocaleString("ko-KR")}</strong>
        </div>
      ) : null}
    </section>
  );
}
