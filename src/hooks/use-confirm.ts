"use client";

import { App } from "antd";

type ConfirmOptions = {
  title: string;
  content?: string;
  okText?: string;
  cancelText?: string;
  danger?: boolean;
  onOk?: () => void | Promise<void>;
};

export function useConfirm() {
  const { modal } = App.useApp();

  return {
    confirm: ({ title, content, okText = "확인", cancelText = "취소", danger, onOk }: ConfirmOptions) =>
      modal.confirm({
        title,
        content,
        okText,
        cancelText,
        okButtonProps: { danger },
        onOk
      }),
    remove: (onOk: () => void | Promise<void>) =>
      modal.confirm({
        title: "삭제하시겠습니까?",
        content: "삭제된 데이터는 복구 정책에 따라 복구가 제한될 수 있습니다.",
        okText: "삭제",
        cancelText: "취소",
        okButtonProps: { danger: true },
        onOk
      })
  };
}
