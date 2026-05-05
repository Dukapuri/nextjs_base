import { ChecklistGrid } from "@/components/dashboard/checklist-grid";
import { HealthCard } from "@/components/dashboard/health-card";
import { UploadPatternCard } from "@/components/dashboard/upload-pattern-card";
import { AppShell } from "@/components/layout/app-shell";
import { LoginDemoForm } from "@/features/auth/login-demo-form";

export default function HomePage() {
  return (
    <AppShell>
      <section className="hero">
        <div>
          <p className="eyebrow">On-premise Next.js Base Kit</p>
          <h1>새 프로젝트를 시작할 때 반복되는 기반 코드를 한 곳에 모읍니다.</h1>
          <p>
            인증, API, 폼, 상태관리, 업로드, 배포 정책을 미리 표준화해서 사내망 프로젝트마다 안정적으로 재사용할 수
            있는 출발점입니다.
          </p>
        </div>
        <div className="hero-card">
          <span>ready modules</span>
          <strong>6</strong>
          <p>Auth / API / Form / Upload / Store / Deploy</p>
        </div>
      </section>

      <ChecklistGrid />

      <section className="two-column">
        <section className="panel">
          <p className="eyebrow">React Hook Form + Zod</p>
          <h2>공통 폼 패턴</h2>
          <LoginDemoForm />
        </section>
        <HealthCard />
      </section>

      <UploadPatternCard />

      <section className="structure panel">
        <p className="eyebrow">Project Structure</p>
        <h2>기능이 커져도 흔들리지 않는 경계</h2>
        <pre>{`src/
  app/                  # routes, layouts, server endpoints
  components/           # reusable UI/form/layout/dashboard blocks
  features/             # auth, checklist, domain features
  hooks/                # query and browser hooks
  lib/                  # api, auth, form, query, upload utilities
  server/               # route response, auth, validation helpers
  stores/               # zustand UI state
  types/                # shared contracts
  config/               # environment and runtime config`}</pre>
      </section>
    </AppShell>
  );
}
