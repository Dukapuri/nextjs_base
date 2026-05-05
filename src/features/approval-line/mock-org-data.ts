import type { OrgDepartment } from "@/features/approval-line/types";

export const mockOrgTree: OrgDepartment[] = [
  {
    id: "company",
    name: "Acme On-premise",
    children: [
      {
        id: "platform",
        name: "플랫폼본부",
        children: [
          {
            id: "platform-fe",
            name: "프론트엔드팀",
            users: [
              {
                id: "u-1001",
                name: "김하늘",
                title: "팀장",
                department: "프론트엔드팀",
                email: "haneul.kim@acme.local"
              },
              {
                id: "u-1002",
                name: "이도윤",
                title: "선임",
                department: "프론트엔드팀",
                email: "doyun.lee@acme.local"
              }
            ]
          },
          {
            id: "platform-be",
            name: "백엔드팀",
            users: [
              {
                id: "u-1101",
                name: "박서준",
                title: "책임",
                department: "백엔드팀",
                email: "seojun.park@acme.local"
              },
              {
                id: "u-1102",
                name: "정유나",
                title: "선임",
                department: "백엔드팀",
                email: "yuna.jung@acme.local"
              }
            ]
          }
        ]
      },
      {
        id: "business",
        name: "사업본부",
        children: [
          {
            id: "sales",
            name: "영업팀",
            users: [
              {
                id: "u-2001",
                name: "최민재",
                title: "팀장",
                department: "영업팀",
                email: "minjae.choi@acme.local"
              },
              {
                id: "u-2002",
                name: "한지우",
                title: "매니저",
                department: "영업팀",
                email: "jiwoo.han@acme.local"
              }
            ]
          },
          {
            id: "strategy",
            name: "전략기획팀",
            users: [
              {
                id: "u-2101",
                name: "오세아",
                title: "책임",
                department: "전략기획팀",
                email: "sea.oh@acme.local"
              },
              {
                id: "u-2102",
                name: "문태오",
                title: "선임",
                department: "전략기획팀",
                email: "taeo.moon@acme.local"
              }
            ]
          }
        ]
      },
      {
        id: "management",
        name: "경영지원본부",
        children: [
          {
            id: "finance",
            name: "재무팀",
            users: [
              {
                id: "u-3001",
                name: "윤아린",
                title: "팀장",
                department: "재무팀",
                email: "arin.yoon@acme.local"
              },
              {
                id: "u-3002",
                name: "강도현",
                title: "매니저",
                department: "재무팀",
                email: "dohyun.kang@acme.local"
              }
            ]
          },
          {
            id: "hr",
            name: "인사팀",
            users: [
              {
                id: "u-3101",
                name: "서은채",
                title: "책임",
                department: "인사팀",
                email: "eunchae.seo@acme.local"
              },
              {
                id: "u-3102",
                name: "임준호",
                title: "매니저",
                department: "인사팀",
                email: "junho.lim@acme.local"
              }
            ]
          }
        ]
      }
    ]
  }
];
