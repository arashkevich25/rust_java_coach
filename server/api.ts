import type { IncomingMessage, ServerResponse } from 'node:http'
import { exercises } from '../src/curriculum.ts'
import type { RunResult } from '../src/runner.ts'
import type { RunProgressEvent, RunStreamEvent } from '../src/runner.ts'
import { runExercise } from './runner.ts'

type Runner = typeof runExercise
const maxBodyBytes = 65_536

function reply(response: ServerResponse, status: number, result: RunResult, streaming: boolean) {
  if (response.destroyed || response.writableEnded) return
  const body = streaming
    ? `${JSON.stringify({ type: 'result', result } satisfies RunStreamEvent)}\n`
    : JSON.stringify(result)
  if (streaming && response.headersSent) {
    response.end(body)
    return
  }
  response.writeHead(status, {
    'Content-Type': streaming ? 'application/x-ndjson; charset=utf-8' : 'application/json',
    'Cache-Control': 'no-store, no-transform',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(body)
}

function sendProgress(response: ServerResponse, event: RunProgressEvent) {
  if (response.destroyed || response.writableEnded) return
  if (!response.headersSent) {
    response.writeHead(200, {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-store, no-transform',
      'X-Content-Type-Options': 'nosniff',
      'X-Accel-Buffering': 'no',
    })
    response.flushHeaders()
  }
  response.write(`${JSON.stringify(event)}\n`)
}

export function createRunHandler(run: Runner = runExercise) {
  let busy = false
  return async (request: IncomingMessage, response: ServerResponse) => {
    const streaming = request.headers.accept?.includes('application/x-ndjson') ?? false
    const error = (status: number, message: string) => reply(response, status, {
      status: 'error', durationMs: 0,
      logs: [{ phase: 'system', output: message, exitCode: null, durationMs: 0 }],
    }, streaming)
    if (request.method !== 'POST') { error(405, 'Use POST to run code.'); return }
    const host = request.headers.host ?? ''
    const origin = request.headers.origin
    if (!/^(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(host) ||
        origin !== `http://${host}` ||
        (request.headers['sec-fetch-site'] && request.headers['sec-fetch-site'] !== 'same-origin')) {
      error(403, 'The code runner accepts same-origin requests on localhost only.')
      return
    }
    if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
      error(415, 'Send code as application/json.')
      return
    }
    if (busy) { error(429, 'Another challenge is running. Please wait for it to finish.'); return }
    busy = true
    const controller = new AbortController()
    const disconnect = () => { if (!response.writableEnded) controller.abort() }
    response.on('close', disconnect)
    const requestTimer = setTimeout(() => {
      controller.abort()
      error(408, 'The request took too long.')
    }, 45_000)
    try {
      let size = 0
      const chunks: Buffer[] = []
      for await (const chunk of request) {
        const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
        size += buffer.length
        if (size > maxBodyBytes) { error(413, 'Code requests are limited to 64 KiB.'); return }
        chunks.push(buffer)
      }
      let body: unknown
      try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')) }
      catch { error(400, 'The request is not valid JSON.'); return }
      if (!body || typeof body !== 'object' || !('exerciseId' in body) ||
          typeof body.exerciseId !== 'string' || !('code' in body) ||
          typeof body.code !== 'string' || !body.code.trim()) {
        error(400, 'An exercise ID and non-empty code are required.')
        return
      }
      if (!('trusted' in body) || body.trusted !== true) {
        error(400, 'Confirm that you trust this code before executing it locally.')
        return
      }
      const exerciseId = body.exerciseId
      const exercise = exercises.find(item => item.id === exerciseId)
      if (!exercise) { error(400, 'Unknown exercise.'); return }
      if (controller.signal.aborted) return
      const progress = (event: RunProgressEvent) => {
        if (streaming) sendProgress(response, event)
      }
      const result = await run(exercise, body.code, controller.signal, undefined, progress)
      reply(response, result.status === 'unavailable' ? 503 : 200, result, streaming)
    } catch (cause) {
      if (!controller.signal.aborted) {
        console.error('Challenge execution failed:', cause)
        error(500, 'The runner failed unexpectedly. See the local server log for details.')
      }
    } finally {
      clearTimeout(requestTimer)
      response.off('close', disconnect)
      busy = false
    }
  }
}
