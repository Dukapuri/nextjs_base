"use client";

import {
  ApartmentOutlined,
  CheckOutlined,
  DeleteOutlined,
  SearchOutlined,
  TeamOutlined,
  UserAddOutlined
} from "@ant-design/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Empty,
  Flex,
  Input,
  Modal,
  Radio,
  Row,
  Segmented,
  Space,
  Table,
  Tag,
  Tree,
  Typography
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useMemo, useState } from "react";

import { useAppMessage } from "@/hooks/use-app-message";
import { useDisclosure } from "@/hooks/use-disclosure";
import { mockOrgTree } from "@/features/approval-line/mock-org-data";
import { filterOrgUsers, findOrgUser, flattenOrgUsers, toOrgTreeData } from "@/features/approval-line/org-utils";
import {
  approvalRoleLabels,
  type ApprovalLine,
  type ApprovalRole,
  type OrgUser,
  type SavedApprovalLine
} from "@/features/approval-line/types";

const roleOptions: Array<{ label: string; value: ApprovalRole }> = [
  { label: "참조인", value: "reference" },
  { label: "검토자", value: "reviewer" },
  { label: "승인자", value: "approver" }
];

const emptyApprovalLine: ApprovalLine = {
  reference: [],
  reviewer: [],
  approver: []
};

const roleTagColor: Record<ApprovalRole, string> = {
  reference: "blue",
  reviewer: "gold",
  approver: "green"
};

export function ApprovalLinePopupDemo() {
  const popup = useDisclosure(false);
  const message = useAppMessage();
  const allUsers = useMemo(() => flattenOrgUsers(mockOrgTree), []);
  const treeData = useMemo(() => toOrgTreeData(mockOrgTree), []);
  const [keyword, setKeyword] = useState("");
  const [selectedUserId, setSelectedUserId] = useState<string>(allUsers[0]?.id ?? "");
  const [targetRole, setTargetRole] = useState<ApprovalRole>("reviewer");
  const [approvalLine, setApprovalLine] = useState<ApprovalLine>(emptyApprovalLine);
  const [savedLines, setSavedLines] = useState<SavedApprovalLine[]>([]);
  const selectedUser = findOrgUser(allUsers, selectedUserId);
  const filteredUsers = filterOrgUsers(allUsers, keyword);

  const columns: ColumnsType<SavedApprovalLine> = [
    {
      title: "생성일",
      dataIndex: "createdAt",
      render: (value: string) => new Date(value).toLocaleString("ko-KR")
    },
    {
      title: "참조인",
      render: (_, record) => renderUserTags(record.reference, "reference")
    },
    {
      title: "검토자",
      render: (_, record) => renderUserTags(record.reviewer, "reviewer")
    },
    {
      title: "승인자",
      render: (_, record) => renderUserTags(record.approver, "approver")
    },
    {
      title: "관리",
      width: 90,
      render: (_, record) => (
        <Button
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() => setSavedLines((lines) => lines.filter((line) => line.id !== record.id))}
        />
      )
    }
  ];

  function addSelectedUser(role = targetRole) {
    if (!selectedUser) {
      message.error("사용자를 먼저 선택하세요.");
      return;
    }

    setApprovalLine((line) => addUserToApprovalLine(line, selectedUser, role));
    message.success(`${selectedUser.name} 님을 ${approvalRoleLabels[role]}에 추가했습니다.`);
  }

  function removeUser(role: ApprovalRole, userId: string) {
    setApprovalLine((line) => ({
      ...line,
      [role]: line[role].filter((user) => user.id !== userId)
    }));
  }

  function saveApprovalLine() {
    const total = Object.values(approvalLine).flat().length;

    if (total === 0) {
      message.error("결재선에 사용자를 한 명 이상 추가하세요.");
      return;
    }

    setSavedLines((lines) => [
      {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...approvalLine
      },
      ...lines
    ]);
    setApprovalLine(emptyApprovalLine);
    popup.onClose();
    message.success("결재선이 상태 목록에 추가되었습니다.");
  }

  return (
    <main className="approval-page">
      <section className="approval-hero">
        <div>
          <Typography.Text className="eyebrow">Approval Line Popup</Typography.Text>
          <Typography.Title>조직도에서 사용자를 찾아 결재선을 구성하는 팝업</Typography.Title>
          <Typography.Paragraph>
            회사 tree 구조, 사용자 검색, 참조인/검토자/승인자 역할 배정, 확인 후 상태 목록 관리까지 mock 데이터로 구성한
            재사용 예시입니다.
          </Typography.Paragraph>
          <Space wrap>
            <Button type="primary" size="large" icon={<ApartmentOutlined />} onClick={popup.onOpen}>
              조직도 팝업 열기
            </Button>
            <Button size="large" onClick={() => setSavedLines([])}>
              상태 초기화
            </Button>
          </Space>
        </div>
        <Card>
          <Badge.Ribbon text="Mock Org">
            <StatisticBlock title="등록된 결재선" value={savedLines.length} />
          </Badge.Ribbon>
        </Card>
      </section>

      <Card title="확인 후 추가된 결재선 상태" className="approval-state-card">
        <Table
          columns={columns}
          dataSource={savedLines}
          rowKey="id"
          locale={{ emptyText: <Empty description="아직 추가된 결재선이 없습니다." /> }}
        />
      </Card>

      <Modal
        title={
          <Space>
            <ApartmentOutlined />
            결재선 조직도 선택
          </Space>
        }
        open={popup.open}
        onCancel={popup.onClose}
        onOk={saveApprovalLine}
        okText="확인"
        cancelText="취소"
        width={1160}
        centered
        destroyOnHidden
      >
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={9}>
            <Card size="small" title="회사 조직도" extra={<Tag color="blue">{allUsers.length}명</Tag>}>
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder="이름, 직책, 부서, 이메일 검색"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                style={{ marginBottom: 12 }}
              />
              <Tree
                showIcon
                defaultExpandAll
                selectedKeys={selectedUserId ? [selectedUserId] : []}
                treeData={treeData}
                icon={<TeamOutlined />}
                onSelect={(keys) => {
                  const key = keys[0]?.toString();
                  const user = findOrgUser(allUsers, key);

                  if (user) {
                    setSelectedUserId(user.id);
                  }
                }}
                height={390}
              />
            </Card>
          </Col>

          <Col xs={24} lg={7}>
            <Card
              size="small"
              title="검색 결과"
              extra={
                <Segmented
                  size="small"
                  options={roleOptions}
                  value={targetRole}
                  onChange={(value) => setTargetRole(value as ApprovalRole)}
                />
              }
            >
              {filteredUsers.length === 0 ? (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="검색 결과가 없습니다." />
              ) : (
                <Space orientation="vertical" size="small" style={{ width: "100%" }}>
                  {filteredUsers.map((user) => (
                    <Card
                      key={user.id}
                      size="small"
                      className={selectedUserId === user.id ? "selected-user-row" : undefined}
                    >
                      <Flex justify="space-between" align="center" gap={12}>
                        <Space>
                          <Avatar>{user.name.slice(0, 1)}</Avatar>
                          <div>
                            <Space>
                              <Typography.Text strong>{user.name}</Typography.Text>
                              <Typography.Text type="secondary">{user.title}</Typography.Text>
                            </Space>
                            <Typography.Paragraph type="secondary" style={{ margin: 0 }}>
                              {user.department} · {user.email}
                            </Typography.Paragraph>
                          </div>
                        </Space>
                        <Space>
                          <Button
                            size="small"
                            type={selectedUserId === user.id ? "primary" : "default"}
                            onClick={() => setSelectedUserId(user.id)}
                          >
                            선택
                          </Button>
                          <Button
                            size="small"
                            icon={<UserAddOutlined />}
                            onClick={() => {
                              setSelectedUserId(user.id);
                              setApprovalLine((line) => addUserToApprovalLine(line, user, targetRole));
                            }}
                          >
                            추가
                          </Button>
                        </Space>
                      </Flex>
                    </Card>
                  ))}
                </Space>
              )}
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card
              size="small"
              title="결재선 구성"
              extra={
                <Button size="small" icon={<UserAddOutlined />} onClick={() => addSelectedUser()}>
                  선택 사용자 추가
                </Button>
              }
            >
              {selectedUser ? (
                <Card size="small" className="selected-user-card">
                  <Flex justify="space-between" align="center" gap={12}>
                    <Space>
                      <Avatar size="large">{selectedUser.name.slice(0, 1)}</Avatar>
                      <div>
                        <Typography.Text strong>{selectedUser.name}</Typography.Text>
                        <Typography.Paragraph type="secondary" style={{ margin: 0 }}>
                          {selectedUser.department} · {selectedUser.title}
                        </Typography.Paragraph>
                      </div>
                    </Space>
                    <Radio.Group
                      size="small"
                      value={targetRole}
                      onChange={(event) => setTargetRole(event.target.value)}
                      options={roleOptions}
                      optionType="button"
                    />
                  </Flex>
                </Card>
              ) : null}

              <Space orientation="vertical" size="middle" style={{ width: "100%", marginTop: 16 }}>
                {roleOptions.map((role) => (
                  <RoleBucket
                    key={role.value}
                    role={role.value}
                    users={approvalLine[role.value]}
                    onRemove={(userId) => removeUser(role.value, userId)}
                  />
                ))}
              </Space>
            </Card>
          </Col>
        </Row>
      </Modal>
    </main>
  );
}

function addUserToApprovalLine(line: ApprovalLine, user: OrgUser, role: ApprovalRole): ApprovalLine {
  const nextLine = removeUserFromAllRoles(line, user.id);

  return {
    ...nextLine,
    [role]: [...nextLine[role], user]
  };
}

function removeUserFromAllRoles(line: ApprovalLine, userId: string): ApprovalLine {
  return {
    reference: line.reference.filter((user) => user.id !== userId),
    reviewer: line.reviewer.filter((user) => user.id !== userId),
    approver: line.approver.filter((user) => user.id !== userId)
  };
}

function RoleBucket({ role, users, onRemove }: { role: ApprovalRole; users: OrgUser[]; onRemove: (userId: string) => void }) {
  return (
    <Card
      size="small"
      title={
        <Space>
          <Tag color={roleTagColor[role]}>{approvalRoleLabels[role]}</Tag>
          <Typography.Text type="secondary">{users.length}명</Typography.Text>
        </Space>
      }
    >
      {users.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={`${approvalRoleLabels[role]}을 추가하세요.`} />
      ) : (
        <Space wrap>
          {users.map((user) => (
            <Tag
              key={user.id}
              color={roleTagColor[role]}
              closable
              onClose={(event) => {
                event.preventDefault();
                onRemove(user.id);
              }}
            >
              {user.name} {user.title}
            </Tag>
          ))}
        </Space>
      )}
    </Card>
  );
}

function renderUserTags(users: OrgUser[], role: ApprovalRole) {
  if (users.length === 0) {
    return <Typography.Text type="secondary">없음</Typography.Text>;
  }

  return (
    <Space wrap>
      {users.map((user) => (
        <Tag key={user.id} color={roleTagColor[role]}>
          {user.name}
        </Tag>
      ))}
    </Space>
  );
}

function StatisticBlock({ title, value }: { title: string; value: number }) {
  return (
    <Flex vertical gap={6} style={{ minWidth: 180 }}>
      <Typography.Text type="secondary">{title}</Typography.Text>
      <Typography.Title level={2} style={{ margin: 0 }}>
        <CheckOutlined /> {value}
      </Typography.Title>
    </Flex>
  );
}
