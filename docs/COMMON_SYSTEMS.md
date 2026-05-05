# Common Systems

이 문서는 프로젝트를 새로 만들 때 반복해서 필요한 공통 시스템의 위치와 사용 기준을 정리합니다.

## 1. 상태관리 기준

| 상태 종류 | 담당 |
| --- | --- |
| 서버 데이터 | React Query |
| 폼 입력 상태 | React Hook Form |
| UI preference, modal, sidebar | Zustand `ui-store` |
| 도메인 draft 상태 | 도메인별 Zustand store |
| URL에 남아야 하는 검색 조건 | search params 또는 table hook |

## 2. Zustand Stores

### UI Store

파일: [ui-store.ts](/Users/hwangseongtae/next_base_source/src/stores/ui-store.ts)

관리 대상:
- `density`: AntD component size
- `themeMode`: light/dark theme
- `sidebarOpen`
- `activeModal`

```ts
const density = useUiStore((state) => state.density);
const setDensity = useUiStore((state) => state.setDensity);
```

### Approval Line Store

파일: [approval-line-store.ts](/Users/hwangseongtae/next_base_source/src/stores/approval-line-store.ts)

관리 대상:
- 결재선 draft
- 저장된 결재선 목록
- 사용자 role 이동
- draft 저장/초기화

```ts
const draft = useApprovalLineStore((state) => state.draft);
const addUser = useApprovalLineStore((state) => state.addUser);
```

## 3. Hooks

| Hook | 용도 |
| --- | --- |
| `useApiQuery` | 표준 GET query |
| `useApiMutation` | POST/PUT/PATCH/DELETE/multipart mutation |
| `useAppMessage` | AntD message/notification wrapper |
| `useConfirm` | 공통 confirm modal |
| `useDisclosure` | modal/drawer open state |
| `useBoolean` | boolean 상태 |
| `useDebounce` | 검색어 debounce |
| `usePagination` | page/size 관리 |
| `useTableState` | keyword/status/pagination 조합 |
| `useFileDownload` | Blob 다운로드 |
| `useLocalStorageState` | localStorage 동기화 |
| `useMounted` | hydration-safe client mounted 체크 |
| `usePermission` | role permission 확인 |
| `useFeatureFlag` | feature flag 확인 |

## 4. Config

| 파일 | 용도 |
| --- | --- |
| `src/config/app.ts` | 앱 이름, locale, timezone |
| `src/config/feature-flags.ts` | 기능 토글 |
| `src/config/permissions.ts` | 권한/역할 매핑 |
| `src/config/navigation.tsx` | 메뉴 config |
| `src/config/env.ts` | 환경변수 wrapper |

## 5. Utilities

| 파일 | 용도 |
| --- | --- |
| `src/lib/query/query-keys.ts` | React Query key factory |
| `src/lib/storage/safe-storage.ts` | SSR-safe storage |
| `src/lib/logger/client-logger.ts` | client logging |
| `src/lib/date/format.ts` | date formatting |
| `src/lib/upload/form-data.ts` | multipart FormData 변환 |

## 6. 개발 규칙

- 화면 컴포넌트에서 axios를 직접 import하지 않습니다.
- query key 문자열을 화면에서 직접 만들지 말고 `queryKeys`를 사용합니다.
- 삭제/위험 작업은 `useConfirm`을 거칩니다.
- 파일 다운로드는 `useFileDownload`를 사용합니다.
- 도메인 draft가 여러 컴포넌트에 걸치면 Zustand store로 분리합니다.
- feature on/off가 필요한 기능은 `feature-flags.ts`에 먼저 등록합니다.
