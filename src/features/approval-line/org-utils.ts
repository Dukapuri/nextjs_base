import type { DataNode } from "antd/es/tree";

import type { OrgDepartment, OrgUser } from "@/features/approval-line/types";

export function flattenOrgUsers(departments: OrgDepartment[]): OrgUser[] {
  return departments.flatMap((department) => [
    ...(department.users ?? []),
    ...flattenOrgUsers(department.children ?? [])
  ]);
}

export function filterOrgUsers(users: OrgUser[], keyword: string) {
  const normalized = keyword.trim().toLowerCase();

  if (!normalized) {
    return users;
  }

  return users.filter((user) =>
    [user.name, user.title, user.department, user.email].join(" ").toLowerCase().includes(normalized)
  );
}

export function toOrgTreeData(departments: OrgDepartment[]): DataNode[] {
  return departments.map((department) => ({
    key: department.id,
    title: department.name,
    selectable: false,
    children: [
      ...(department.children ? toOrgTreeData(department.children) : []),
      ...(department.users ?? []).map((user) => ({
        key: user.id,
        title: `${user.name} ${user.title}`,
        isLeaf: true
      }))
    ]
  }));
}

export function findOrgUser(users: OrgUser[], userId?: string) {
  return users.find((user) => user.id === userId) ?? null;
}
