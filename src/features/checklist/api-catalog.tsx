import {
  ApiOutlined,
  CloudDownloadOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  SearchOutlined,
  UploadOutlined
} from "@ant-design/icons";
import type { ReactNode } from "react";

export type ApiCatalogItem = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "MULTIPART" | "DOWNLOAD";
  endpoint: string;
  title: string;
  description: string;
  icon: ReactNode;
  example: string;
};

export const apiCatalog: ApiCatalogItem[] = [
  {
    method: "GET",
    endpoint: "/mock/resources",
    title: "목록 조회",
    description: "페이지, 검색어, 상태 같은 query parameter를 표준 serializer로 보냅니다.",
    icon: <SearchOutlined />,
    example: `const page = await api.get<PageResponse<Resource>>("/mock/resources", {
  query: { page: 1, size: 10, keyword: "admin", status: "active" }
});`
  },
  {
    method: "POST",
    endpoint: "/mock/resources",
    title: "생성",
    description: "body는 그대로 전달하고 서버는 ApiResponse<T>로 감싸서 반환합니다.",
    icon: <PlusOutlined />,
    example: `const created = await api.post<Resource, ResourceBody>(
  "/mock/resources",
  { name: "Audit Log", status: "active" }
);`
  },
  {
    method: "PUT",
    endpoint: "/mock/resources/:id",
    title: "전체 수정",
    description: "전체 필드를 교체하는 저장 화면에서 사용합니다.",
    icon: <EditOutlined />,
    example: `const saved = await api.put<Resource, ResourceBody>(
  "/mock/resources/1",
  { name: "User Admin", status: "active", description: "..." }
);`
  },
  {
    method: "PATCH",
    endpoint: "/mock/resources/:id",
    title: "부분 수정",
    description: "상태 변경, 단일 필드 변경 같은 작은 액션에 사용합니다.",
    icon: <ApiOutlined />,
    example: `const patched = await api.patch<Resource, Partial<ResourceBody>>(
  "/mock/resources/1",
  { status: "disabled" }
);`
  },
  {
    method: "DELETE",
    endpoint: "/mock/resources/:id",
    title: "삭제",
    description: "confirm modal과 함께 사용하고 성공 시 query invalidation을 수행합니다.",
    icon: <DeleteOutlined />,
    example: `await api.delete<{ deleted: true }>("/mock/resources/1");`
  },
  {
    method: "MULTIPART",
    endpoint: "/mock/upload",
    title: "파일 업로드",
    description: "파일, 배열, 중첩 객체를 FormData로 변환해서 전송합니다.",
    icon: <UploadOutlined />,
    example: `await api.multipart<UploadResult>(
  "/mock/upload",
  toFormData({ files, metadata: { category: "manual" } })
);`
  },
  {
    method: "DOWNLOAD",
    endpoint: "/mock/download",
    title: "파일 다운로드",
    description: "Blob과 파일명을 반환받아 브라우저에서 저장합니다.",
    icon: <CloudDownloadOutlined />,
    example: `const file = await api.download("/mock/download", {
  query: { format: "csv" }
});`
  }
];
