import type { Metadata } from "next";

import { ApprovalLinePopupDemo } from "@/features/approval-line/approval-line-popup";

export const metadata: Metadata = {
  title: "Approval Line Popup",
  description: "Organization tree approval line popup demo"
};

export default function PopupPage() {
  return <ApprovalLinePopupDemo />;
}
