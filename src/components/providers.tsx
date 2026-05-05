"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { App, ConfigProvider, theme } from "antd";
import { useState, type ReactNode } from "react";

import { createQueryClient } from "@/lib/query/query-client";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: "#315f4d",
          colorInfo: "#315f4d",
          colorSuccess: "#2f6b4f",
          colorWarning: "#d8a545",
          colorError: "#be5a38",
          borderRadius: 14,
          fontFamily: "Georgia, 'Times New Roman', serif"
        },
        components: {
          Card: {
            borderRadiusLG: 24
          },
          Button: {
            borderRadius: 999
          }
        }
      }}
    >
      <App>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </App>
    </ConfigProvider>
  );
}
