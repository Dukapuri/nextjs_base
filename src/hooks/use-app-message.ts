"use client";

import { App } from "antd";

export function useAppMessage() {
  const { message, notification } = App.useApp();

  return {
    success: (content: string) => message.success(content),
    error: (content: string) => message.error(content),
    info: (content: string) => message.info(content),
    notifySuccess: (messageText: string, description?: string) =>
      notification.success({ message: messageText, description }),
    notifyError: (messageText: string, description?: string) => notification.error({ message: messageText, description })
  };
}
