"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { App, ConfigProvider, theme } from "antd";
import { useState, type ReactNode } from "react";

import { createQueryClient } from "@/lib/query/query-client";
import { useUiStore } from "@/stores/ui-store";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => createQueryClient());
  const themeMode = useUiStore((state) => state.themeMode);
  const density = useUiStore((state) => state.density);

  return (
    <ConfigProvider
      componentSize={density === "compact" ? "small" : "middle"}
      theme={{
        algorithm: themeMode === "dark" ? theme.darkAlgorithm : theme.defaultAlgorithm,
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
