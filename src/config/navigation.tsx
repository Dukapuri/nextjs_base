import { ApartmentOutlined, AppstoreOutlined, ApiOutlined, SettingOutlined } from "@ant-design/icons";
import type { ReactNode } from "react";

import { permissions, type Permission } from "@/config/permissions";

export type NavigationItem = {
  key: string;
  label: string;
  href: string;
  icon?: ReactNode;
  permissions?: Permission[];
};

export const navigationItems: NavigationItem[] = [
  {
    key: "catalog",
    label: "공통 카탈로그",
    href: "/",
    icon: <AppstoreOutlined />
  },
  {
    key: "approval-popup",
    label: "결재선 팝업",
    href: "/ui/popup",
    icon: <ApartmentOutlined />,
    permissions: [permissions.approvalLineRead]
  },
  {
    key: "api",
    label: "API 규칙",
    href: "/#api",
    icon: <ApiOutlined />
  },
  {
    key: "settings",
    label: "설정",
    href: "/#settings",
    icon: <SettingOutlined />,
    permissions: [permissions.systemAdmin]
  }
];
