import { fail, ok } from "@/server/api/response";
import { mockResources } from "@/server/api/mock-data";
import type { ResourceBody } from "@/types/resource";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const resource = mockResources.find((item) => item.id === id);

  if (!resource) {
    return fail("NOT_FOUND", "리소스를 찾을 수 없습니다.", 404);
  }

  return ok(resource);
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body = (await request.json()) as ResourceBody;
  const resource = mockResources.find((item) => item.id === id);

  if (!resource) {
    return fail("NOT_FOUND", "리소스를 찾을 수 없습니다.", 404);
  }

  return ok({
    ...resource,
    name: body.name,
    status: body.status,
    owner: body.owner ?? resource.owner,
    description: body.description ?? resource.description,
    updatedAt: new Date().toISOString()
  });
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body = (await request.json()) as Partial<ResourceBody>;
  const resource = mockResources.find((item) => item.id === id);

  if (!resource) {
    return fail("NOT_FOUND", "리소스를 찾을 수 없습니다.", 404);
  }

  return ok({
    ...resource,
    ...body,
    updatedAt: new Date().toISOString()
  });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const exists = mockResources.some((item) => item.id === id);

  if (!exists) {
    return fail("NOT_FOUND", "리소스를 찾을 수 없습니다.", 404);
  }

  return ok({ deleted: true, id }, "리소스가 삭제되었습니다.");
}
