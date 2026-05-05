import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="app-shell">
      <nav className="topbar">
        <strong>Next On-premise Base</strong>
        <span>Reusable project starter</span>
      </nav>
      {children}
    </main>
  );
}
