/**
 * Centralized API client and configuration for SmartHome OS.
 * Automatically adapts between browser runtime, server-side rendering (SSR),
 * local development, and Docker container networking.
 */

export const getApiBaseUrl = (): string => {
  if (typeof window === 'undefined' && process.env.INTERNAL_API_URL) {
    return process.env.INTERNAL_API_URL.replace(/\/$/, '');
  }
  return (process.env.NEXT_PUBLIC_API_URL || '/api').replace(/\/$/, '');
};

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  details?: unknown;
}

export async function apiFetch<T = unknown>(endpoint: string, options: RequestInit = {}) {
  const fallback = 'The service is temporarily unavailable. Please try again later.';
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const headers = new Headers(options.headers);
  if (typeof options.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  try {
    const response = await fetch(`${getApiBaseUrl()}${path}`, { ...options, headers });
    const data: ApiResponse<T> | null = await response.json().catch(() => null);
    const ok = response.ok && data?.success === true;
    return { ok, status: response.status, data, error: ok ? undefined : data?.error || fallback };
  } catch {
    return { ok: false, status: 0, data: null, error: fallback };
  }
}
