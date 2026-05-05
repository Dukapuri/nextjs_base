import { Empty, Result, Skeleton, type ResultProps } from "antd";

type FeedbackStateProps = {
  type: "loading" | "empty" | "error";
  title?: string;
  description?: string;
  action?: ResultProps["extra"];
};

export function FeedbackState({ type, title, description, action }: FeedbackStateProps) {
  if (type === "loading") {
    return <Skeleton active paragraph={{ rows: 4 }} />;
  }

  if (type === "empty") {
    return <Empty description={description ?? title ?? "데이터가 없습니다."} />;
  }

  return <Result status="error" title={title ?? "오류가 발생했습니다."} subTitle={description} extra={action} />;
}
