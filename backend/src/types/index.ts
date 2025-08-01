export interface ChatRequest {
  prompt: string;
}

export interface ChatResponse {
  ok: true;
  text: string;
}

export interface ErrorResponse {
  ok: false;
  error: string;
  code: string;
  retryAfter?: number;
}

export interface HealthResponse {
  ok: true;
  status: 'healthy';
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  code?: string;
  data?: any;
}
