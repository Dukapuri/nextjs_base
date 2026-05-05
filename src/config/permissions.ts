export const permissions = {
  approvalLineRead: "approval-line:read",
  approvalLineWrite: "approval-line:write",
  userRead: "user:read",
  userWrite: "user:write",
  systemAdmin: "system:admin"
} as const;

export type Permission = (typeof permissions)[keyof typeof permissions];

export type AppRole = "admin" | "manager" | "viewer";

export const rolePermissions: Record<AppRole, Permission[]> = {
  admin: Object.values(permissions),
  manager: [permissions.approvalLineRead, permissions.approvalLineWrite, permissions.userRead],
  viewer: [permissions.approvalLineRead, permissions.userRead]
};
