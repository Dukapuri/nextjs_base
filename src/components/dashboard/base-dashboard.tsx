"use client";

import {
  ApiOutlined,
  CheckCircleOutlined,
  CloudServerOutlined,
  DatabaseOutlined,
  FormOutlined,
  LockOutlined,
  UploadOutlined
} from "@ant-design/icons";
import { Alert, Button, Card, Col, Descriptions, Divider, Drawer, Flex, Form, Row, Space, Statistic, Table, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useState } from "react";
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
import { useHealthQuery } from "@/hooks/use-health-query";
import { useAppMessage } from "@/hooks/use-app-message";
import { useConfirm } from "@/hooks/use-confirm";
import { useDebounce } from "@/hooks/use-debounce";
import { useDisclosure } from "@/hooks/use-disclosure";
import { useZodForm } from "@/lib/form/use-zod-form";
import { toFormData } from "@/lib/upload/form-data";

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

type ModuleRow = {
  key: string;
  module: string;
  owner: string;
  status: "ready" | "draft" | "extend";
  description: string;
};

const moduleRows: ModuleRow[] = [
  {
    key: "auth",
    module: "Auth",
    owner: "src/lib/auth",
    status: "extend",
    description: "NextAuth credentials 기본값과 LDAP/SSO 확장 지점"
  },
  {
    key: "api",
    module: "API Client",
    owner: "src/lib/api",
    status: "ready",
    description: "표준 응답 unwrap, query builder, multipart, download 규칙"
  },
  {
    key: "form",
    module: "Form Kit",
    owner: "src/components/form",
    status: "ready",
    description: "RHF + Zod + AntD Input/Textarea/Select/DatePicker/Upload"
  },
  {
    key: "state",
    module: "UI State",
    owner: "src/stores",
    status: "draft",
    description: "Zustand 기반 sidebar/modal/toast 확장 영역"
  }
];

const statusColor: Record<ModuleRow["status"], string> = {
  ready: "green",
  draft: "gold",
  extend: "blue"
};

export function BaseDashboard() {
  const healthQuery = useHealthQuery();
  const requestModal = useDisclosure();
  const drawer = useDisclosure();
  const feedback = useAppMessage();
  const { remove } = useConfirm();
  const [keyword, setKeyword] = useState("");
  const debouncedKeyword = useDebounce(keyword, 350);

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

  const searchForm = useZodForm(searchFormSchema, {
    keyword: "",
    status: "all"
  });

  const columns: ColumnsType<ModuleRow> = [
    {
      title: "Module",
      dataIndex: "module",
      render: (value: string) => <Typography.Text strong>{value}</Typography.Text>
    },
    {
      title: "Owner",
      dataIndex: "owner",
      responsive: ["md"]
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (value: ModuleRow["status"]) => <Tag color={statusColor[value]}>{value}</Tag>
    },
    {
      title: "Description",
      dataIndex: "description",
      responsive: ["lg"]
    },
    {
      title: "Action",
      render: (_, record) => (
        <Button size="small" onClick={() => feedback.info(`${record.module} 패턴을 선택했습니다.`)}>
          선택
        </Button>
      )
    }
  ];

  const filteredRows = moduleRows.filter((row) =>
    [row.module, row.owner, row.description].join(" ").toLowerCase().includes(debouncedKeyword.toLowerCase())
  );

  return (
    <main className="antd-shell">
      <section className="antd-hero">
        <div>
          <Typography.Text className="eyebrow">Ant Design On-premise Base</Typography.Text>
          <Typography.Title>프로젝트마다 반복되는 공통 작업을 바로 가져다 쓰는 베이스</Typography.Title>
          <Typography.Paragraph>
            API 규칙, Form 규칙, Modal/Confirm, Upload, Table, Feedback 상태를 Ant Design 기준으로 묶었습니다. 여기서
            새 feature를 만들 때 같은 패턴만 복사하면 됩니다.
          </Typography.Paragraph>
          <Space wrap>
            <Button type="primary" size="large" icon={<FormOutlined />} onClick={requestModal.onOpen}>
              요청 폼 열기
            </Button>
            <Button size="large" icon={<CloudServerOutlined />} onClick={drawer.onOpen}>
              프로젝트 구조 보기
            </Button>
          </Space>
        </div>
        <Card className="hero-status-card">
          <Statistic title="Reusable Blocks" value={18} suffix="+" />
          <Divider />
          <Space orientation="vertical">
            <Tag icon={<CheckCircleOutlined />} color="green">
              yarn + Next 16
            </Tag>
            <Tag icon={<CheckCircleOutlined />} color="green">
              AntD 6 UI System
            </Tag>
            <Tag icon={<CheckCircleOutlined />} color="green">
              Typed API Rules
            </Tag>
          </Space>
        </Card>
      </section>

      <Row gutter={[18, 18]}>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic title="Auth" value="NextAuth" prefix={<LockOutlined />} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic title="API" value="Typed" prefix={<ApiOutlined />} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic title="Forms" value="RHF+Zod" prefix={<FormOutlined />} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic title="Upload" value="Multipart" prefix={<UploadOutlined />} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[18, 18]} className="dashboard-row">
        <Col xs={24} xl={14}>
          <SectionCard
            eyebrow="Common Table"
            title="공통 모듈 관리 테이블"
            description="Table, Tag, action button, 검색 debounce 패턴입니다."
            action={
              <Button
                danger
                onClick={() =>
                  remove(() => {
                    feedback.success("삭제 confirm 흐름이 실행되었습니다.");
                  })
                }
              >
                Confirm 예시
              </Button>
            }
          >
            <Form
              layout="vertical"
              onValuesChange={(changed) => {
                if ("keyword" in changed) {
                  setKeyword(changed.keyword);
                }
              }}
              onFinish={(values) => feedback.success(`검색 조건 적용: ${JSON.stringify(values)}`)}
            >
              <Row gutter={12}>
                <Col xs={24} md={14}>
                  <RhfInput control={searchForm.control} name="keyword" label="검색어" placeholder="api, form, auth..." />
                </Col>
                <Col xs={24} md={10}>
                  <RhfSelect
                    control={searchForm.control}
                    name="status"
                    label="상태"
                    options={[
                      { label: "전체", value: "all" },
                      { label: "Ready", value: "ready" },
                      { label: "Draft", value: "draft" }
                    ]}
                  />
                </Col>
              </Row>
            </Form>
            <Table columns={columns} dataSource={filteredRows} pagination={false} />
          </SectionCard>
        </Col>

        <Col xs={24} xl={10}>
          <SectionCard eyebrow="Server State" title="Health API" description="React Query + 표준 API client 사용 예시입니다.">
            {healthQuery.isLoading ? <FeedbackState type="loading" /> : null}
            {healthQuery.error ? (
              <FeedbackState type="error" title="Health check 실패" description={healthQuery.error.message} />
            ) : null}
            {healthQuery.data ? (
              <Descriptions column={1} bordered>
                <Descriptions.Item label="service">{healthQuery.data.service}</Descriptions.Item>
                <Descriptions.Item label="status">
                  <Tag color="green">{healthQuery.data.status}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="checked">{new Date(healthQuery.data.checkedAt).toLocaleString("ko-KR")}</Descriptions.Item>
              </Descriptions>
            ) : null}
          </SectionCard>
        </Col>
      </Row>

      <Row gutter={[18, 18]} className="dashboard-row">
        <Col xs={24} xl={13}>
          <SectionCard eyebrow="Form Kit" title="여러 필드를 가진 공통 요청 폼" description="Input, Password, Textarea, Select, DatePicker, Checkbox, Upload를 RHF로 감쌉니다.">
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

                feedback.notifySuccess("FormData 생성 완료", `fields: ${Array.from(formData.keys()).join(", ")}`);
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
          <SectionCard eyebrow="API Rules" title="공통 API 호출 규칙" description="컴포넌트는 axios를 직접 만지지 않고 `api` 객체만 사용합니다.">
            <Alert
              type="success"
              showIcon
              title="표준 규칙"
              description="서버는 ApiResponse<T>를 반환하고, 클라이언트는 성공 시 data만 받고 실패 시 ApiClientError를 throw합니다."
            />
            <pre>{`const user = await api.get<User>("/users/1");

const page = await api.get<PageResponse<User>>("/users", {
  query: { page: 1, size: 20, role: ["admin"] }
});

const result = await api.multipart<UploadResult>(
  "/attachments",
  toFormData({ files, metadata })
);`}</pre>
          </SectionCard>
        </Col>
      </Row>

      <CommonModal
        title="공통 Modal 예시"
        open={requestModal.open}
        onCancel={requestModal.onClose}
        onOk={() => {
          feedback.success("Modal submit 패턴 실행");
          requestModal.onClose();
        }}
      >
        <Typography.Paragraph>
          `useDisclosure`로 open/close를 제어하고, AntD `App` provider의 message/notification/confirm을 공통 hook으로
          사용합니다.
        </Typography.Paragraph>
      </CommonModal>

      <Drawer title="프로젝트 구조" open={drawer.open} onClose={drawer.onClose} size="large">
        <Space orientation="vertical" size="middle">
          <Alert type="info" showIcon title="기능은 features, 반복 UI는 components, 정책은 lib/server에 둡니다." />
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
          <Card>
            <Flex gap={8} align="center">
              <DatabaseOutlined />
              <Typography.Text>다음 단계는 권한 메뉴 config, 목록 query factory, auth hook까지 추가하면 됩니다.</Typography.Text>
            </Flex>
          </Card>
        </Space>
      </Drawer>
    </main>
  );
}
