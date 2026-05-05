"use client";

import { rolePermissions, type AppRole, type Permission } from "@/config/permissions";

export function usePermission(role: AppRole = "admin") {
  const granted = rolePermissions[role];

  return {
    role,
    permissions: granted,
    can: (permission: Permission) => granted.includes(permission),
    canEvery: (permissions: Permission[] = []) => permissions.every((permission) => granted.includes(permission)),
    canSome: (permissions: Permission[] = []) => permissions.length === 0 || permissions.some((permission) => granted.includes(permission))
  };
}
