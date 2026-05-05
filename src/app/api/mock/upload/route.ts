import { ok } from "@/server/api/response";

export async function POST(request: Request) {
  const formData = await request.formData();
  const files = formData.getAll("files").filter((value) => value instanceof File);
  const metadata = formData.get("metadata");

  return ok({
    uploadedCount: files.length,
    fileNames: files.map((file) => file.name),
    metadata: typeof metadata === "string" ? JSON.parse(metadata) : null,
    receivedAt: new Date().toISOString()
  });
}
