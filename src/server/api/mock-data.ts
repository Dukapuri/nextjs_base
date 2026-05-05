import type { Resource } from "@/types/resource";

export const mockResources: Resource[] = [
  {
    id: "1",
    name: "User Admin",
    status: "active",
    owner: "platform",
    description: "사용자 목록, 상세, 권한 관리를 위한 기본 리소스입니다.",
    updatedAt: "2026-05-05T08:00:00.000Z"
  },
  {
    id: "2",
    name: "Audit Log",
    status: "active",
    owner: "security",
    description: "온프레미스 환경에서 외부 SaaS 없이 감사 로그를 확인합니다.",
    updatedAt: "2026-05-05T08:10:00.000Z"
  },
  {
    id: "3",
    name: "File Archive",
    status: "draft",
    owner: "storage",
    description: "multipart 업로드와 파일 다운로드 흐름을 검증합니다.",
    updatedAt: "2026-05-05T08:20:00.000Z"
  }
];
