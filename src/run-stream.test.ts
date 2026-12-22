import { describe, expect, it } from 'vitest'
import { readRunStream } from './run-stream'
import type { RunResult, RunStreamEvent } from './runner'

describe('runner output stream', () => {
  it('parses progress and final results across chunk boundaries', async () => {
    const events: RunStreamEvent[] = [
      { type: 'phase', phase: 'compile', message: 'Compiling checks…' },
      { type: 'output', phase: 'compile', output: 'compiler café' },
      { type: 'phase', phase: 'tests', message: 'Running checks…' },
      { type: 'output', phase: 'tests', output: 'test result: ok' },
      { type: 'result', result: { status: 'passed', durationMs: 42, logs: [] } },
    ]
    const bytes = new TextEncoder().encode(`${events.map(event => JSON.stringify(event)).join('\n')}\n`)
    const response = new Response(new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes.slice(0, 29))
        controller.enqueue(bytes.slice(29, 61))
        controller.enqueue(bytes.slice(61))
        controller.close()
      },
    }))
    const progress: Exclude<RunStreamEvent, { type: 'result' }>[] = []

    const result = await readRunStream(response, event => progress.push(event))

    expect(result.status).toBe('passed')
    expect(progress).toEqual(events.slice(0, -1))
  })

  it('rejects a stream without a final result', async () => {
    const response = new Response(
      `${JSON.stringify({ type: 'phase', phase: 'compile', message: 'Compiling' })}\n`,
    )

    await expect(readRunStream(response, () => {})).rejects.toThrow(
      'Runner stream ended without a final result.',
    )
  })

  it('accepts a legacy JSON result from a runner that does not stream NDJSON', async () => {
    const result: RunResult = {
      status: 'passed',
      durationMs: 42,
      logs: [{ phase: 'tests', output: 'tests passed', exitCode: 0, durationMs: 1 }],
    }

    await expect(
      readRunStream(new Response(JSON.stringify(result)), () => {}),
    ).resolves.toEqual(result)
  })
})
