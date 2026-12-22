/**
 * HTTP client for the backend API. This is the only place in the frontend that calls fetch.
 * The backend always reports errors as {"detail", "code"}; `detail` is user-facing text in Spanish.
 */

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    public readonly detail: string,
  ) {
    super(detail)
    this.name = 'ApiError'
  }
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  json?: unknown
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' }
  let body: string | undefined

  if (options.json !== undefined) {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(options.json)
  }

  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body,
    })
  } catch {
    throw new ApiError(0, 'network_error', 'No se pudo conectar con el servidor.')
  }

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new ApiError(
      response.status,
      typeof error?.code === 'string' ? error.code : 'unknown_error',
      typeof error?.detail === 'string' ? error.detail : 'Ocurrió un error inesperado.',
    )
  }
  return (await response.json()) as T
}
