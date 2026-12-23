import { apiRequest } from "./api";

export interface Model {
  id: string;
  provider_id: string;
  display_name: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function fetchModels(): Promise<Model[]> {
  const response = await apiRequest<ApiResponse<Model[]>>("/models");
  return response.data;
}