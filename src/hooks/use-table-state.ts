"use client";

import { useState } from "react";

import { useDebounce } from "@/hooks/use-debounce";
import { usePagination } from "@/hooks/use-pagination";

export function useTableState(defaultKeyword = "") {
  const [keyword, setKeyword] = useState(defaultKeyword);
  const [status, setStatus] = useState("all");
  const debouncedKeyword = useDebounce(keyword, 300);
  const pagination = usePagination();

  return {
    keyword,
    setKeyword,
    debouncedKeyword,
    status,
    setStatus,
    ...pagination,
    reset: () => {
      setKeyword(defaultKeyword);
      setStatus("all");
      pagination.setPagination({ page: 1, size: 10 });
    }
  };
}
