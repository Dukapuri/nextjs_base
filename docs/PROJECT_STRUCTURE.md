# Project Structure

이 프로젝트는 온프레미스 Next.js 프로젝트를 반복해서 만들 때 공통 기반으로 사용하기 위한 구조입니다.

## 폴더 구조

```txt
src/
  app/
    api/mock/              # mock REST, upload, download route handlers
    layout.tsx             # provider, global style
    page.tsx               # AntD catalog dashboard
  components/
    common/                # SectionCard, CommonModal, FeedbackState
    dashboard/             # base dashboard catalog screen
    form/                  # RHF + AntD field wrappers
    layout/                # app shell candidates
    ui/                    # small UI wrappers
  config/
    env.ts                 # runtime environment config
  features/
    auth/                  # auth UI or domain feature
    checklist/             # catalog/checklist data
  hooks/
    use-api-query.ts       # GET query hook
    use-api-mutation.ts    # POST/PUT/PATCH/DELETE/multipart mutation hook
    use-file-download.ts   # Blob download helper
    use-permission.ts      # role permission check
    use-table-state.ts     # common table state
    use-app-message.ts     # AntD App message/notification wrapper
    use-confirm.ts         # confirm modal wrapper
    use-debounce.ts        # search debounce
    use-disclosure.ts      # modal/drawer open state
  lib/
    api/                   # axios instance, api object, endpoint registry, utilities
    auth/                  # NextAuth options
    form/                  # useZodForm
    query/                 # QueryClient setup
    upload/                # FormData utility
  server/
    api/                   # server response helper and mock data
  stores/
    ui-store.ts            # Zustand UI state
    approval-line-store.ts # approval line draft/saved state
  types/
    api.ts                 # ApiResponse, PageResponse
    resource.ts            # mock resource contracts
```

## 공통 UI 작성 기준

반복되는 화면 블록은 `components/common`에 둡니다.

```txt
components/common/
  section-card.tsx
  common-modal.tsx
  feedback-state.tsx
```

업무 화면에서는 AntD `Card`, `Modal`, `Result`, `Skeleton`을 직접 반복해서 쓰지 말고 가능한 공통 wrapper를 먼저 사용합니다.

## Form 작성 기준

폼은 `zod schema`, `useZodForm`, `components/form` field wrapper 조합으로 작성합니다.

```ts
const form = useZodForm(schema, defaultValues);

<Form onFinish={form.handleSubmit(onSubmit)}>
  <RhfInput control={form.control} name="name" label="이름" />
  <RhfSelect control={form.control} name="status" label="상태" options={options} />
  <RhfTextarea control={form.control} name="description" label="설명" />
</Form>;
```

현재 제공되는 필드는 다음과 같습니다.

| 컴포넌트 | 용도 |
| --- | --- |
| `RhfInput` | text/password |
| `RhfTextarea` | 장문 입력 |
| `RhfSelect` | 단일/다중 select |
| `RhfDatePicker` | 날짜 |
| `RhfCheckbox` | boolean |
| `RhfUpload` | 파일 배열 |

## API 작성 기준

API 경로는 `lib/api/endpoints.ts`에 등록합니다. 호출은 `api` 객체나 `useApiQuery`, `useApiMutation`을 사용합니다.

```ts
api.get<T>(path, { query });
api.post<T, Body>(path, body);
api.put<T, Body>(path, body);
api.patch<T, Partial<Body>>(path, body);
api.delete<T>(path);
api.multipart<T>(path, formData);
api.download(path, { query });
```

## Server Route 작성 기준

서버 route handler는 `ok`, `fail`로 응답합니다.

```ts
return ok(data);
return fail("NOT_FOUND", "데이터를 찾을 수 없습니다.", 404);
```

## 온프레미스 기준

이 베이스 프로젝트는 다음 기준을 기본값으로 둡니다.

| 항목 | 기준 |
| --- | --- |
| build | Next standalone output |
| package manager | yarn |
| external SaaS | 필수 의존성 없음 |
| env | `.env.example` 기준 |
| log/audit | `server/api`에서 확장 |
| auth | NextAuth credentials 기본, LDAP/SSO 확장 가능 |
