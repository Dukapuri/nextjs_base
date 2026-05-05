"use client";

import { useState } from "react";

import { api, type ApiDownloadResult } from "@/lib/api/client";
import type { QueryParams } from "@/lib/api/api-utils";

export function useFileDownload() {
  const [downloading, setDownloading] = useState(false);

  async function download(path: string, query?: QueryParams) {
    setDownloading(true);

    try {
      const file = await api.download(path, { query });
      saveBlob(file);
      return file;
    } finally {
      setDownloading(false);
    }
  }

  return { downloading, download };
}

function saveBlob(file: ApiDownloadResult) {
  const url = URL.createObjectURL(file.blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = file.fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}
