export type ApprovalRole = "reference" | "reviewer" | "approver";

export type OrgUser = {
  id: string;
  name: string;
  title: string;
  department: string;
  email: string;
};

export type OrgDepartment = {
  id: string;
  name: string;
  children?: OrgDepartment[];
  users?: OrgUser[];
};

export type ApprovalLine = Record<ApprovalRole, OrgUser[]>;

export type SavedApprovalLine = ApprovalLine & {
  id: string;
  createdAt: string;
};

export const approvalRoleLabels: Record<ApprovalRole, string> = {
  reference: "참조인",
  reviewer: "검토자",
  approver: "승인자"
};
