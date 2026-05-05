import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Providers } from "@/components/providers";

import "antd/dist/reset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next On-premise Base",
  description: "Reusable Next.js base project for on-premise applications"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
