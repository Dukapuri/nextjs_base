export type ChecklistGroup = {
  title: string;
  description: string;
  items: string[];
};

export const checklistGroups: ChecklistGroup[] = [
  {
    title: "Auth Foundation",
    description: "NextAuth, credentials login, session helpers, role guard extension point.",
    items: ["Credentials Provider", "JWT session", "route guard", "LDAP/SSO 확장 포인트"]
  },
  {
    title: "API Layer",
    description: "Server response wrapper and Axios client with normalized errors.",
    items: ["Axios instance", "interceptor", "ApiResponse type", "server response helper"]
  },
  {
    title: "Forms",
    description: "React Hook Form and Zod based reusable form controls.",
    items: ["useZodForm", "BaseInput", "server error mapping", "submit loading"]
  },
  {
    title: "Multipart Upload",
    description: "Reusable FormData conversion and multipart API helper.",
    items: ["toFormData", "single/multiple files", "JSON metadata", "size validation policy"]
  },
  {
    title: "Client State",
    description: "Zustand handles UI-only state while React Query owns server state.",
    items: ["sidebar store", "modal store", "query client", "cache policy"]
  },
  {
    title: "On-premise Ready",
    description: "Standalone output, local env files, health check, no mandatory SaaS dependency.",
    items: ["standalone build", ".env.example", "health API", "local font/CDN policy"]
  }
];
