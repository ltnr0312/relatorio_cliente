export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string;
  error: ApiErrorResponse | null;
}

export interface ApiErrorResponse {
  code: string;
  details: unknown[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
