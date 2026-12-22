import { afterEach, describe, expect, it, vi } from 'vitest'

import { API_URL, ApiError, request } from '../api'

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

type Init = RequestInit & { headers: Record<string, string> }

function firstCall(mocked: { mock: { calls: Parameters<typeof fetch>[] } }): [unknown, Init] {
  const [url, init] = mocked.mock.calls[0]!
  return [url, init as Init]
}

describe('request', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('sends JSON and returns the response body', async () => {
    const fakeFetch = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse(201, { id: 1 }))
    vi.stubGlobal('fetch', fakeFetch)

    const result = await request<{ id: number }>('/items', {
      method: 'POST',
      json: { name: 'Example' },
    })

    expect(result).toEqual({ id: 1 })
    const [url, init] = firstCall(fakeFetch)
    expect(url).toBe(`${API_URL}/items`)
    expect(init.method).toBe('POST')
    expect(init.headers['Content-Type']).toBe('application/json')
    expect(init.body).toBe('{"name":"Example"}')
  })

  it('turns an API error into an ApiError with detail and code', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse(409, {
          detail: 'El elemento ya existe.',
          code: 'already_exists',
        }),
      ),
    )

    await expect(request('/items')).rejects.toMatchObject({
      status: 409,
      code: 'already_exists',
      detail: 'El elemento ya existe.',
    })
  })

  it('uses a generic error when the error response is not JSON', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('bad gateway', { status: 502 })))

    const error = await request('/health').catch((e: unknown) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect((error as ApiError).code).toBe('unknown_error')
  })

  it('reports network_error when the server does not respond', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    await expect(request('/health')).rejects.toMatchObject({ status: 0, code: 'network_error' })
  })
})
