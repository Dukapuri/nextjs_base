import { ok } from "@/server/api/response";
import { mockResources } from "@/server/api/mock-data";
import type { PageResponse } from "@/types/api";
import type { Resource, ResourceBody } from "@/types/resource";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") ?? 1);
  const size = Number(url.searchParams.get("size") ?? 10);
  const keyword = url.searchParams.get("keyword")?.toLowerCase() ?? "";
  const status = url.searchParams.get("status");

  const filtered = mockResources.filter((resource) => {
    const matchesKeyword = keyword ? `${resource.name} ${resource.description}`.toLowerCase().includes(keyword) : true;
    const matchesStatus = status && status !== "all" ? resource.status === status : true;
    return matchesKeyword && matchesStatus;
  });

  const data: PageResponse<Resource> = {
    items: filtered.slice((page - 1) * size, page * size),
    page,
    size,
    total: filtered.length
  };

  return ok(data);
}

export async function POST(request: Request) {
  const body = (await request.json()) as ResourceBody;
  const created: Resource = {
    id: String(mockResources.length + 1),
    name: body.name,
    status: body.status,
    owner: body.owner ?? "platform",
    description: body.description ?? "새로 생성된 mock resource입니다.",
    updatedAt: new Date().toISOString()
  };

  return ok(created, "리소스가 생성되었습니다.");
}
