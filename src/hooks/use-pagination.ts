"use client";

import { useState } from "react";

export type PaginationState = {
  page: number;
  size: number;
};

export function usePagination(defaultState: PaginationState = { page: 1, size: 10 }) {
  const [pagination, setPagination] = useState(defaultState);

  return {
    pagination,
    setPagination,
    resetPage: () => setPagination((state) => ({ ...state, page: 1 })),
    setPage: (page: number) => setPagination((state) => ({ ...state, page })),
    setSize: (size: number) => setPagination({ page: 1, size })
  };
}
