import { createServer } from 'node:http'
import { describe, expect, it, vi } from 'vitest'
import type { RunResult } from '../src/runner.ts'
import { createRunHandler } from './api.ts'
import type { runExercise } from './runner.ts'

const passed: RunResult = { status: 'passed', durationMs: 1, logs: [] }

async function withServer(run: typeof runExercise, test: (url: string) => Promise<void>) {
  const handler = createRunHandler(run)
  const server = createServer((request, response) => void handler(request, response))
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    const address = server.address()
    if (!address || typeof address === 'string') throw new Error('No test server address')
    await test(`http://127.0.0.1:${address.port}`)
  } finally {
    server.closeAllConnections()
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  }
}

function request(url: string, body: unknown, origin = url) {
  return fetch(url, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('localhost execution API', () => {
  it('runs valid same-origin requests with explicit trust', async () => {
    const run = vi.fn<typeof runExercise>().mockResolvedValue(passed)
    await withServer(run, async url => {
      const response = await request(url, { exerciseId: 'rust-max', code: 'source', trusted: true })
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual(passed)
      expect(run.mock.calls[0][0].id).toBe('rust-max')
      expect(run.mock.calls[0][1]).toBe('source')
    })
  })

  it('streams phase output and a final result as newline-delimited JSON', async () => {
    const run = vi.fn<typeof runExercise>(async (_exercise, _code, _signal, _command, onProgress) => {
      onProgress?.({ type: 'phase', phase: 'compile', message: 'Compiling checks…' })
      onProgress?.({ type: 'output', phase: 'compile', output: 'compiler output' })
      return passed
    })
    await withServer(run, async url => {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Accept: 'application/x-ndjson',
          Origin: url,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ exerciseId: 'rust-max', code: 'source', trusted: true }),
      })
      const events = (await response.text()).trim().split('\n').map(line => JSON.parse(line))

      expect(response.headers.get('content-type')).toContain('application/x-ndjson')
      expect(events).toEqual([
        { type: 'phase', phase: 'compile', message: 'Compiling checks…' },
        { type: 'output', phase: 'compile', output: 'compiler output' },
        { type: 'result', result: passed },
      ])
    })
  })

  it('rejects foreign origins before invoking a compiler', async () => {
    const run = vi.fn<typeof runExercise>().mockResolvedValue(passed)
    await withServer(run, async url => {
      const response = await request(url, { exerciseId: 'rust-max', code: 'source', trusted: true }, 'https://other.example')
      expect(response.status).toBe(403)
      expect(run).not.toHaveBeenCalled()
    })
  })

  it.each([
    { exerciseId: 'rust-max', code: 'source' },
    { exerciseId: 'rust-max', code: 'source', trusted: false },
    { exerciseId: 'unknown', code: 'source', trusted: true },
    { exerciseId: 'rust-max', code: '  ', trusted: true },
    { exerciseId: 7, code: 'source', trusted: true },
  ])('rejects invalid or unconfirmed requests: %j', async body => {
    const run = vi.fn<typeof runExercise>().mockResolvedValue(passed)
    await withServer(run, async url => {
      expect((await request(url, body)).status).toBe(400)
      expect(run).not.toHaveBeenCalled()
    })
  })

  it('rejects oversized requests', async () => {
    const run = vi.fn<typeof runExercise>().mockResolvedValue(passed)
    await withServer(run, async url => {
      const response = await request(url, { exerciseId: 'rust-max', code: 'x'.repeat(70_000), trusted: true })
      expect(response.status).toBe(413)
      expect(run).not.toHaveBeenCalled()
    })
  })

  it('rejects parallel runs instead of overloading the host', async () => {
    let release: (result: RunResult) => void = () => { throw new Error('Run not started') }
    let started: () => void = () => {}
    const ready = new Promise<void>(resolve => { started = resolve })
    const run = vi.fn<typeof runExercise>(() => new Promise(resolve => { release = resolve; started() }))
    await withServer(run, async url => {
      const first = request(url, { exerciseId: 'rust-max', code: 'source', trusted: true })
      await ready
      try {
        expect((await request(url, { exerciseId: 'rust-max', code: 'source', trusted: true })).status).toBe(429)
      } finally { release(passed) }
      expect((await first).status).toBe(200)
    })

  })

  it('cancels work when the client disconnects', async () => {
    let started: () => void = () => {}
    let cancelled: () => void = () => {}
    const ready = new Promise<void>(resolve => { started = resolve })
    const stopped = new Promise<void>(resolve => { cancelled = resolve })
    const run = vi.fn<typeof runExercise>((_exercise, _code, signal) =>
      new Promise(resolve => {
        signal?.addEventListener('abort', () => {
          cancelled()
          resolve({ ...passed, status: 'cancelled' })
        }, { once: true })
        started()
      }))
    await withServer(run, async url => {
      const controller = new AbortController()
      const response = fetch(url, {
        method: 'POST',
        headers: { Origin: url, 'Content-Type': 'application/json' },
        body: JSON.stringify({ exerciseId: 'rust-max', code: 'source', trusted: true }),
        signal: controller.signal,
      })
      const rejected = expect(response).rejects.toThrow()
      await ready
      controller.abort()
      await rejected
      await stopped
    })
  })
})
