import { Card, Flex, Typography, type CardProps } from "antd";
import type { ReactNode } from "react";

type SectionCardProps = CardProps & {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function SectionCard({ eyebrow, title, description, action, children, ...props }: SectionCardProps) {
  return (
    <Card {...props}>
      <Flex align="flex-start" justify="space-between" gap={16} wrap="wrap">
        <div>
          {eyebrow ? <Typography.Text className="eyebrow">{eyebrow}</Typography.Text> : null}
          <Typography.Title level={3} style={{ marginTop: 4 }}>
            {title}
          </Typography.Title>
          {description ? <Typography.Paragraph type="secondary">{description}</Typography.Paragraph> : null}
        </div>
        {action}
      </Flex>
      {children}
    </Card>
  );
}
