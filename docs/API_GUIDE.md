# API Usage Guide

이 프로젝트의 API 규칙은 “서버 응답 포맷은 통일하고, 클라이언트 컴포넌트는 axios를 직접 알지 못하게 한다”는 기준으로 구성합니다.

## 1. 기본 규칙

서버는 항상 `ApiResponse<T>` 형태를 반환합니다.

```ts
type ApiResponse<T> =
  | {
      ok: true;
      data: T;
      message?: string;
    }
  | {
      ok: false;
      error: {
        code: string;
        message: string;
        details?: unknown;
        requestId?: string;
      };
    };
```

클라이언트는 `api.get`, `api.post`, `api.put`, `api.patch`, `api.delete`, `api.multipart`, `api.download`를 사용합니다. 성공하면 `data`만 받고, 실패하면 `ApiClientError`가 throw됩니다.

## 2. Endpoint 등록

API 경로 문자열은 화면마다 직접 쓰지 말고 [endpoints.ts](/Users/hwangseongtae/next_base_source/src/lib/api/endpoints.ts)에 모읍니다.

```ts
export const apiEndpoints = {
  resources: "/mock/resources",
  resourceDetail: (id: string) => `/mock/resources/${id}`,
  upload: "/mock/upload",
  download: "/mock/download"
} as const;
```

## 3. GET

목록 조회는 query object를 사용합니다. `undefined`, `null`, 빈 문자열은 자동으로 제외되고 배열은 반복 query key로 직렬화됩니다.

```ts
const page = await api.get<PageResponse<Resource>>(apiEndpoints.resources, {
  query: {
    page: 1,
    size: 10,
    keyword: "admin",
    status: "active"
  }
});
```

React Query에서는 `useApiQuery`를 사용합니다.

```ts
const resourcesQuery = useApiQuery<PageResponse<Resource>>({
  queryKey: ["resources", keyword, status],
  path: apiEndpoints.resources,
  query: { page: 1, size: 10, keyword, status }
});
```

## 4. POST

생성은 body 타입을 명시합니다.

```ts
const created = await api.post<Resource, ResourceBody>(apiEndpoints.resources, {
  name: "Audit Log",
  status: "active",
  owner: "security",
  description: "감사 로그 관리"
});
```

Mutation에서는 성공 후 invalidate할 query key를 같이 지정합니다.

```ts
const createResource = useApiMutation<Resource, ResourceBody>({
  method: "post",
  path: apiEndpoints.resources,
  invalidateKeys: [["resources"]]
});
```

## 5. PUT

PUT은 전체 수정에 사용합니다. 수정 화면의 저장 버튼처럼 전체 필드를 교체하는 경우에 사용합니다.

```ts
const saved = await api.put<Resource, ResourceBody>(apiEndpoints.resourceDetail("1"), {
  name: "User Admin",
  status: "active",
  owner: "platform",
  description: "사용자 관리"
});
```

## 6. PATCH

PATCH는 부분 수정에 사용합니다. 상태 변경, 즐겨찾기 토글, 단일 필드 저장처럼 작은 액션에 적합합니다.

```ts
const patched = await api.patch<Resource, Partial<ResourceBody>>(apiEndpoints.resourceDetail("1"), {
  status: "disabled"
});
```

## 7. DELETE

삭제는 반드시 confirm modal과 함께 사용합니다.

```ts
confirm.remove(async () => {
  await api.delete<{ deleted: true; id: string }>(apiEndpoints.resourceDetail("1"));
  message.success("삭제되었습니다.");
});
```

## 8. Multipart Upload

파일과 JSON metadata를 같이 보낼 때는 `toFormData`를 사용합니다. 중첩 객체는 JSON 문자열로 변환되고, 파일 배열은 같은 key로 반복 append됩니다.

```ts
const formData = toFormData({
  files,
  metadata: {
    category: "manual",
    retentionDays: 30
  }
});

const result = await api.multipart<{
  uploadedCount: number;
  fileNames: string[];
}>(apiEndpoints.upload, formData);
```

서버에서는 `request.formData()`로 수신합니다.

```ts
export async function POST(request: Request) {
  const formData = await request.formData();
  const files = formData.getAll("files").filter((value) => value instanceof File);
  const metadata = formData.get("metadata");

  return ok({
    uploadedCount: files.length,
    metadata: typeof metadata === "string" ? JSON.parse(metadata) : null
  });
}
```

## 9. Download

다운로드는 Blob, 파일명, content type을 반환합니다.

```ts
const file = await api.download(apiEndpoints.download, {
  query: { format: "csv" }
});

const url = URL.createObjectURL(file.blob);
const anchor = document.createElement("a");
anchor.href = url;
anchor.download = file.fileName;
anchor.click();
URL.revokeObjectURL(url);
```

## 10. Error Handling

API 실패는 `ApiClientError`로 normalize됩니다.

```ts
try {
  await api.get<Resource>("/unknown");
} catch (error) {
  const apiError = normalizeApiError(error);
  message.error(apiError.message);
}
```

에러 객체에는 `code`, `message`, `status`, `details`, `requestId`가 들어갈 수 있습니다.

## 11. 서버 Route Handler 작성 규칙

서버 route는 [response.ts](/Users/hwangseongtae/next_base_source/src/server/api/response.ts)의 `ok`, `fail` helper를 사용합니다.

```ts
export async function GET() {
  return ok({ status: "healthy" });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name) {
    return fail("VALIDATION_ERROR", "name은 필수입니다.", 400, {
      field: "name"
    });
  }

  return ok({ id: "1", ...body });
}
```

## 12. 현재 제공되는 Mock API

| Method | Path | 설명 |
| --- | --- | --- |
| GET | `/api/mock/health` | health check |
| GET | `/api/mock/resources` | 목록 조회 |
| POST | `/api/mock/resources` | 생성 |
| GET | `/api/mock/resources/:id` | 상세 조회 |
| PUT | `/api/mock/resources/:id` | 전체 수정 |
| PATCH | `/api/mock/resources/:id` | 부분 수정 |
| DELETE | `/api/mock/resources/:id` | 삭제 |
| POST | `/api/mock/upload` | multipart upload |
| GET | `/api/mock/download` | csv download |
