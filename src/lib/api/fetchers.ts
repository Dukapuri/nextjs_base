import { api, axiosApiClient } from "@/lib/api/client";
import type { QueryParams } from "@/lib/api/api-utils";

export async function getApi<T>(url: string, query?: QueryParams) {
  return api.get<T>(url, { query });
}

export async function postApi<TResponse, TBody = unknown>(url: string, body?: TBody) {
  return api.post<TResponse, TBody>(url, body);
}

export async function postMultipartApi<TResponse>(url: string, formData: FormData) {
  return api.multipart<TResponse>(url, formData);
}

export async function downloadApi(url: string, query?: QueryParams) {
  const response = await axiosApiClient.get<Blob>(url, {
    params: query,
    responseType: "blob"
  });

  return response.data;
}
