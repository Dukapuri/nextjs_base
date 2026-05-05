import { apiClient } from "@/lib/api/client";

export async function getApi<T>(url: string, params?: Record<string, unknown>) {
  const response = await apiClient.get<T>(url, { params });
  return response.data;
}

export async function postApi<TResponse, TBody = unknown>(url: string, body?: TBody) {
  const response = await apiClient.post<TResponse>(url, body);
  return response.data;
}

export async function postMultipartApi<TResponse>(url: string, formData: FormData) {
  const response = await apiClient.post<TResponse>(url, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return response.data;
}
