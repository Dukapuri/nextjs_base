"use client";

import {
  ApiOutlined,
  AppstoreOutlined,
  CloudDownloadOutlined,
  CloudServerOutlined,
  DeleteOutlined,
  LayoutOutlined,
  PlusOutlined,
  SafetyCertificateOutlined,
  UploadOutlined
} from "@ant-design/icons";
import {
  Alert,
  Button,
  Card,
  Col,
  Descriptions,
  Divider,
  Drawer,
  Form,
  Row,
  Space,
  Statistic,
  Tabs,
  Table,
  Tag,
  Timeline,
  Typography
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { z } from "zod";

import { CommonModal } from "@/components/common/common-modal";
import { FeedbackState } from "@/components/common/feedback-state";
import { SectionCard } from "@/components/common/section-card";
import { RhfCheckbox } from "@/components/form/rhf-checkbox";
import { RhfDatePicker } from "@/components/form/rhf-date-picker";
import { RhfInput } from "@/components/form/rhf-input";
import { RhfSelect } from "@/components/form/rhf-select";
import { RhfTextarea } from "@/components/form/rhf-textarea";
import { RhfUpload } from "@/components/form/rhf-upload";
import { apiCatalog } from "@/features/checklist/api-catalog";
import { apiEndpoints } from "@/lib/api/endpoints";
import { useApiMutation } from "@/hooks/use-api-mutation";
import { useApiQuery } from "@/hooks/use-api-query";
import { useAppMessage } from "@/hooks/use-app-message";
import { useConfirm } from "@/hooks/use-confirm";
import { useDebounce } from "@/hooks/use-debounce";
import { useDisclosure } from "@/hooks/use-disclosure";
import { useFileDownload } from "@/hooks/use-file-download";
import { useZodForm } from "@/lib/form/use-zod-form";
import { api } from "@/lib/api/client";
import { toFormData } from "@/lib/upload/form-data";
import { queryKeys } from "@/lib/query/query-keys";
import type { PageResponse } from "@/types/api";
import type { Resource, ResourceBody } from "@/types/resource";

const requestFormSchema = z.object({
  title: z.string().min(2, "제목을 2자 이상 입력하세요."),
  apiPath: z.string().min(1, "API 경로를 입력하세요."),
  method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),
  role: z.string().min(1, "권한을 선택하세요."),
  dueDate: z.unknown().optional(),
  description: z.string().min(10, "설명을 10자 이상 입력하세요."),
  urgent: z.boolean(),
  files: z.array(z.unknown()).optional()
});

const searchFormSchema = z.object({
  keyword: z.string(),
  status: z.string()
});

const resourceFormSchema = z.object({
  name: z.string().min(2, "리소스명을 입력하세요."),
  status: z.enum(["active", "disabled", "draft"]),
  owner: z.string().min(2, "담당자를 입력하세요."),
  description: z.string().min(5, "설명을 입력하세요.")
});

type CommonModule = {
  key: string;
  title: string;
  owner: string;
  status: "ready" | "draft" | "extend";
  description: string;
};

const commonModules: CommonModule[] = [
  {
    key: "ui",
    title: "Common UI",
    owner: "src/components/common",
    status: "ready",
    description: "SectionCard, CommonModal, FeedbackState, layout block"
  },
  {
    key: "form",
    title: "Form Kit",
    owner: "src/components/form",
    status: "ready",
    description: "RHF + Zod + AntD Input/Textarea/Select/DatePicker/Checkbox/Upload"
  },
  {
    key: "hooks",
    title: "Common Hooks",
    owner: "src/hooks",
    status: "ready",
    description: "useDisclosure, useConfirm, useDebounce, useApiQuery, useApiMutation"
  },
  {
    key: "api",
    title: "API Layer",
    owner: "src/lib/api",
    status: "ready",
    description: "typed methods, endpoint registry, query builder, response unwrap, error normalize"
  },
  {
    key: "server",
    title: "Server API",
    owner: "src/server/api",
    status: "extend",
    description: "response wrapper, mock REST route, upload/download route"
  }
];

const statusColor: Record<CommonModule["status"], string> = {
  ready: "green",
  draft: "gold",
  extend: "blue"
};

export function BaseDashboard() {
  const message = useAppMessage();
  const confirm = useConfirm();
  const modal = useDisclosure();
  const drawer = useDisclosure();
  const fileDownload = useFileDownload();

  const searchForm = useZodForm(searchFormSchema, {
    keyword: "",
    status: "all"
  });
  const keyword = searchForm.watch("keyword");
  const status = searchForm.watch("status");
  const debouncedKeyword = useDebounce(keyword, 300);

  const resourcesQuery = useApiQuery<PageResponse<Resource>>({
    queryKey: queryKeys.resources({ keyword: debouncedKeyword, status }),
    path: apiEndpoints.resources,
    query: {
      page: 1,
      size: 10,
      keyword: debouncedKeyword,
      status
    }
  });

  const createResource = useApiMutation<Resource, ResourceBody>({
    method: "post",
    path: apiEndpoints.resources,
    invalidateKeys: [["mock", "resources"]],
    options: {
      onSuccess: (resource) => message.success(`${resource.name} 생성 예시가 실행되었습니다.`)
    }
  });

  const requestForm = useZodForm(requestFormSchema, {
    title: "사용자 목록 API",
    apiPath: "/api/users",
    method: "GET",
    role: "admin",
    dueDate: undefined,
    description: "온프레미스 관리자 화면에서 반복 사용하는 API 요청 템플릿입니다.",
    urgent: false,
    files: []
  });

  const resourceForm = useZodForm(resourceFormSchema, {
    name: "Policy Center",
    status: "active",
    owner: "platform",
    description: "공통 API mutation 예시입니다."
  });

  const moduleColumns: ColumnsType<CommonModule> = [
    {
      title: "공통 영역",
      dataIndex: "title",
      render: (value: string) => <Typography.Text strong>{value}</Typography.Text>
    },
    {
      title: "폴더",
      dataIndex: "owner",
      responsive: ["md"],
      render: (value: string) => <Typography.Text code>{value}</Typography.Text>
    },
    {
      title: "상태",
      dataIndex: "status",
      render: (value: CommonModule["status"]) => <Tag color={statusColor[value]}>{value}</Tag>
    },
    {
      title: "설명",
      dataIndex: "description",
      responsive: ["lg"]
    }
  ];

  const resourceColumns: ColumnsType<Resource> = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value: string) => <Typography.Text strong>{value}</Typography.Text>
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (value: Resource["status"]) => <Tag color={value === "active" ? "green" : value === "draft" ? "gold" : "red"}>{value}</Tag>
    },
    {
      title: "Owner",
      dataIndex: "owner",
      responsive: ["md"]
    },
    {
      title: "Action",
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            onClick={() =>
              api.patch<Resource, Partial<ResourceBody>>(apiEndpoints.resourceDetail(record.id), { status: "disabled" }).then(() => {
                message.success("PATCH 예시가 실행되었습니다.");
              })
            }
          >
            Patch
          </Button>
          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() =>
              confirm.remove(async () => {
                await api.delete(apiEndpoints.resourceDetail(record.id));
                message.success("DELETE 예시가 실행되었습니다.");
              })
            }
          />
        </Space>
      )
    }
  ];

  return (
    <main className="antd-shell">
      <section className="antd-hero">
        <div>
          <Typography.Text className="eyebrow">On-premise Next.js Base Catalog</Typography.Text>
          <Typography.Title>자주 쓰는 공통 작업을 탭 하나에서 확인하고 가져다 쓰는 베이스</Typography.Title>
          <Typography.Paragraph>
            UI, Form, Modal, Table, API, Upload, 문서화 기준을 Ant Design 화면으로 묶었습니다. 새 프로젝트에서는 이
            탭을 체크리스트처럼 보고 필요한 패턴을 복사하면 됩니다.
          </Typography.Paragraph>
          <Space wrap>
            <Button type="primary" size="large" icon={<AppstoreOutlined />} onClick={modal.onOpen}>
              공통 Modal 열기
            </Button>
            <Button size="large" icon={<CloudServerOutlined />} onClick={drawer.onOpen}>
              폴더 구조 보기
            </Button>
          </Space>
        </div>
        <Card className="hero-status-card">
          <Statistic title="Common Blocks" value={24} suffix="+" />
          <Divider />
          <Space orientation="vertical">
            <Tag icon={<SafetyCertificateOutlined />} color="green">
              Next 16 + yarn
            </Tag>
            <Tag icon={<LayoutOutlined />} color="green">
              AntD 6 catalog UI
            </Tag>
            <Tag icon={<ApiOutlined />} color="green">
              GET/POST/PUT/PATCH/DELETE/upload/download
            </Tag>
          </Space>
        </Card>
      </section>

      <Tabs
        className="catalog-tabs"
        type="card"
        items={[
          {
            key: "overview",
            label: "공통 체크",
            children: (
              <Row gutter={[18, 18]}>
                <Col xs={24} lg={16}>
                  <SectionCard eyebrow="Common Catalog" title="현재 베이스에 포함된 공통 영역">
                    <Table columns={moduleColumns} dataSource={commonModules} pagination={false} />
                  </SectionCard>
                </Col>
                <Col xs={24} lg={8}>
                  <SectionCard eyebrow="Usage Flow" title="새 기능 만들 때 순서">
                    <Timeline
                      items={[
                        { color: "green", content: "features에 도메인 폴더 생성" },
                        { color: "green", content: "lib/api/endpoints.ts에 endpoint 등록" },
                        { color: "blue", content: "useApiQuery/useApiMutation으로 서버 상태 연결" },
                        { color: "blue", content: "components/form의 RHF 필드 조합" },
                        { color: "gray", content: "docs/API_GUIDE.md에 사용 규칙 기록" }
                      ]}
                    />
                  </SectionCard>
                </Col>
              </Row>
            )
          },
          {
            key: "forms",
            label: "폼/업로드",
            children: (
              <Row gutter={[18, 18]}>
                <Col xs={24} xl={13}>
                  <SectionCard eyebrow="Form Kit" title="Input, Select, DatePicker, Textarea, Checkbox, Upload">
                    <Form
                      layout="vertical"
                      onFinish={requestForm.handleSubmit((values) => {
                        const formData = toFormData({
                          title: values.title,
                          apiPath: values.apiPath,
                          method: values.method,
                          role: values.role,
                          description: values.description,
                          urgent: values.urgent,
                          files: values.files as File[]
                        });
                        message.notifySuccess("FormData 생성 완료", `fields: ${Array.from(formData.keys()).join(", ")}`);
                      })}
                    >
                      <Row gutter={12}>
                        <Col xs={24} md={12}>
                          <RhfInput control={requestForm.control} name="title" label="요청명" />
                        </Col>
                        <Col xs={24} md={12}>
                          <RhfInput control={requestForm.control} name="apiPath" label="API Path" />
                        </Col>
                        <Col xs={24} md={12}>
                          <RhfSelect
                            control={requestForm.control}
                            name="method"
                            label="Method"
                            options={["GET", "POST", "PUT", "PATCH", "DELETE"].map((value) => ({ label: value, value }))}
                          />
                        </Col>
                        <Col xs={24} md={12}>
                          <RhfSelect
                            control={requestForm.control}
                            name="role"
                            label="Required Role"
                            options={[
                              { label: "Admin", value: "admin" },
                              { label: "Manager", value: "manager" },
                              { label: "Viewer", value: "viewer" }
                            ]}
                          />
                        </Col>
                        <Col xs={24} md={12}>
                          <RhfDatePicker control={requestForm.control} name="dueDate" label="Due Date" />
                        </Col>
                        <Col xs={24} md={12}>
                          <RhfCheckbox control={requestForm.control} name="urgent" label="긴급 작업으로 표시" />
                        </Col>
                        <Col span={24}>
                          <RhfTextarea control={requestForm.control} name="description" label="설명" />
                        </Col>
                        <Col span={24}>
                          <RhfUpload control={requestForm.control} name="files" label="첨부파일" />
                        </Col>
                      </Row>
                      <Button type="primary" htmlType="submit" icon={<UploadOutlined />}>
                        FormData 만들기
                      </Button>
                    </Form>
                  </SectionCard>
                </Col>
                <Col xs={24} xl={11}>
                  <SectionCard eyebrow="Form Rule" title="폼 공통화 기준">
                    <Alert
                      type="info"
                      showIcon
                      title="도메인 폼은 schema + defaultValues + RHF field 조합으로 작성합니다."
                      description="AntD Form.Item validation UI는 wrapper가 담당하고, submit 이후 API mutation과 toast는 feature 컴포넌트에서 조합합니다."
                    />
                    <pre>{`const form = useZodForm(schema, defaultValues);

<Form onFinish={form.handleSubmit(onSubmit)}>
  <RhfInput control={form.control} name="name" label="이름" />
  <RhfTextarea control={form.control} name="memo" label="메모" />
  <RhfUpload control={form.control} name="files" label="첨부" />
</Form>`}</pre>
                  </SectionCard>
                </Col>
              </Row>
            )
          },
          {
            key: "table",
            label: "테이블/검색",
            children: (
              <SectionCard eyebrow="Data Pattern" title="검색 + debounce + React Query + Table">
                <Form layout="vertical">
                  <Row gutter={12}>
                    <Col xs={24} md={14}>
                      <RhfInput control={searchForm.control} name="keyword" label="검색어" placeholder="User Admin, Audit..." />
                    </Col>
                    <Col xs={24} md={10}>
                      <RhfSelect
                        control={searchForm.control}
                        name="status"
                        label="상태"
                        options={[
                          { label: "전체", value: "all" },
                          { label: "Active", value: "active" },
                          { label: "Draft", value: "draft" },
                          { label: "Disabled", value: "disabled" }
                        ]}
                      />
                    </Col>
                  </Row>
                </Form>
                {resourcesQuery.isLoading ? <FeedbackState type="loading" /> : null}
                {resourcesQuery.error ? <FeedbackState type="error" description={resourcesQuery.error.message} /> : null}
                {resourcesQuery.data ? (
                  <Table columns={resourceColumns} dataSource={resourcesQuery.data.items} rowKey="id" pagination={false} />
                ) : null}
              </SectionCard>
            )
          },
          {
            key: "api",
            label: "API 규칙",
            children: (
              <Row gutter={[18, 18]}>
                {apiCatalog.map((item) => (
                  <Col xs={24} lg={12} key={`${item.method}-${item.endpoint}`}>
                    <Card
                      title={
                        <Space>
                          {item.icon}
                          {item.title}
                        </Space>
                      }
                      extra={<Tag color={item.method === "DELETE" ? "red" : item.method === "GET" ? "blue" : "green"}>{item.method}</Tag>}
                    >
                      <Typography.Text code>{item.endpoint}</Typography.Text>
                      <Typography.Paragraph style={{ marginTop: 12 }}>{item.description}</Typography.Paragraph>
                      <pre>{item.example}</pre>
                    </Card>
                  </Col>
                ))}
              </Row>
            )
          },
          {
            key: "mutation",
            label: "Mutation 예시",
            children: (
              <Row gutter={[18, 18]}>
                <Col xs={24} xl={12}>
                  <SectionCard eyebrow="POST Mutation" title="생성 mutation 공통 패턴">
                    <Form
                      layout="vertical"
                      onFinish={resourceForm.handleSubmit((values) => {
                        createResource.mutate(values);
                      })}
                    >
                      <RhfInput control={resourceForm.control} name="name" label="리소스명" />
                      <RhfSelect
                        control={resourceForm.control}
                        name="status"
                        label="상태"
                        options={[
                          { label: "Active", value: "active" },
                          { label: "Draft", value: "draft" },
                          { label: "Disabled", value: "disabled" }
                        ]}
                      />
                      <RhfInput control={resourceForm.control} name="owner" label="담당자" />
                      <RhfTextarea control={resourceForm.control} name="description" label="설명" />
                      <Button type="primary" htmlType="submit" icon={<PlusOutlined />} loading={createResource.isPending}>
                        POST 생성 예시
                      </Button>
                    </Form>
                  </SectionCard>
                </Col>
                <Col xs={24} xl={12}>
                  <SectionCard eyebrow="Download" title="다운로드와 모달/컨펌">
                    <Space wrap>
                      <Button
                        type="primary"
                        icon={<CloudDownloadOutlined />}
                        loading={fileDownload.downloading}
                        onClick={() =>
                          fileDownload.download(apiEndpoints.download).then((file) => {
                            message.success(`${file.fileName} 다운로드 API 호출 완료`);
                          })
                        }
                      >
                        Download API 호출
                      </Button>
                      <Button onClick={modal.onOpen}>Modal 열기</Button>
                      <Button
                        danger
                        onClick={() =>
                          confirm.confirm({
                            title: "위험 작업을 실행할까요?",
                            content: "AntD App modal 기반 공통 confirm hook 예시입니다.",
                            danger: true,
                            onOk: () => {
                              message.success("Confirm OK");
                            }
                          })
                        }
                      >
                        Confirm 열기
                      </Button>
                    </Space>
                    <Divider />
                    <Alert
                      type="success"
                      showIcon
                      title="mutation hook 규칙"
                      description="생성/수정/삭제 후 invalidateKeys로 목록 query를 자동 갱신합니다."
                    />
                  </SectionCard>
                </Col>
              </Row>
            )
          },
          {
            key: "structure",
            label: "폴더 구조",
            children: (
              <Row gutter={[18, 18]}>
                <Col xs={24} lg={12}>
                  <SectionCard eyebrow="Folder Map" title="프로젝트 구조">
                    <pre>{`src/
  app/                  # App Router, pages, route handlers
  app/api/mock/         # GET/POST/PUT/PATCH/DELETE/upload/download examples
  components/common/    # Card, Modal, Feedback, layout-level reusable UI
  components/form/      # React Hook Form + AntD field wrappers
  features/             # domain feature modules and catalog data
  hooks/                # common UI hooks and API query/mutation hooks
  lib/api/              # axios instance, api object, endpoints, api utilities
  lib/form/             # useZodForm
  lib/query/            # QueryClient policy
  lib/upload/           # FormData helper
  server/api/           # response wrapper and server mock data
  stores/               # Zustand state
  types/                # shared contracts`}</pre>
                  </SectionCard>
                </Col>
                <Col xs={24} lg={12}>
                  <SectionCard eyebrow="Docs" title="문서 위치">
                    <Descriptions column={1} bordered>
                      <Descriptions.Item label="API 사용 설명서">
                        <Typography.Text code>docs/API_GUIDE.md</Typography.Text>
                      </Descriptions.Item>
                      <Descriptions.Item label="프로젝트 구조 설명">
                        <Typography.Text code>docs/PROJECT_STRUCTURE.md</Typography.Text>
                      </Descriptions.Item>
                      <Descriptions.Item label="시작 문서">
                        <Typography.Text code>README.md</Typography.Text>
                      </Descriptions.Item>
                    </Descriptions>
                  </SectionCard>
                </Col>
              </Row>
            )
          }
        ]}
      />

      <CommonModal
        title="공통 Modal 예시"
        open={modal.open}
        onCancel={modal.onClose}
        onOk={() => {
          message.success("Modal submit 패턴 실행");
          modal.onClose();
        }}
      >
        <Typography.Paragraph>
          `useDisclosure`로 open/close를 제어하고, AntD `App` provider의 message, notification, confirm을 공통 hook으로
          사용합니다.
        </Typography.Paragraph>
      </CommonModal>

      <Drawer title="프로젝트 구조" open={drawer.open} onClose={drawer.onClose} size="large">
        <Space orientation="vertical" size="middle">
          <Alert type="info" showIcon title="공통 규칙은 lib/hooks/components에 두고, 업무별 화면은 features에 둡니다." />
          <Descriptions column={1} bordered>
            <Descriptions.Item label="API">
              <Typography.Text code>src/lib/api</Typography.Text>
            </Descriptions.Item>
            <Descriptions.Item label="Forms">
              <Typography.Text code>src/components/form</Typography.Text>
            </Descriptions.Item>
            <Descriptions.Item label="Hooks">
              <Typography.Text code>src/hooks</Typography.Text>
            </Descriptions.Item>
            <Descriptions.Item label="Server">
              <Typography.Text code>src/server/api</Typography.Text>
            </Descriptions.Item>
          </Descriptions>
          <Alert type="success" showIcon title="자세한 사용법은 docs/API_GUIDE.md와 docs/PROJECT_STRUCTURE.md에 기록했습니다." />
        </Space>
      </Drawer>
    </main>
  );
}
