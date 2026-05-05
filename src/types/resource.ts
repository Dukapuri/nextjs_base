export type ResourceStatus = "active" | "disabled" | "draft";

export type Resource = {
  id: string;
  name: string;
  status: ResourceStatus;
  owner: string;
  description: string;
  updatedAt: string;
};

export type ResourceBody = {
  name: string;
  status: ResourceStatus;
  owner?: string;
  description?: string;
};
