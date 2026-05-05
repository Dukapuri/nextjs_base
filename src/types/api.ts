export type ApiSuccess<T> = {
  ok: true;
  data: T;
  message?: string;
};

export type ApiFailure = {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
    requestId?: string;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export type ApiErrorShape = ApiFailure["error"] & {
  status?: number;
};

export type PageRequest = {
  page?: number;
  size?: number;
  keyword?: string;
  sort?: string;
};

export type PageResponse<T> = {
  items: T[];
  page: number;
  size: number;
  total: number;
};
