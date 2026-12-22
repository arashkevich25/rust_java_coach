import { isRunStreamEvent } from './runner'
import { isRunResult } from './runner'
import type { RunProgressEvent, RunResult } from './runner'

export async function readRunStream(
  response: Response,
  onProgress: (event: RunProgressEvent) => void,
): Promise<RunResult> {
  const reader = response.body?.getReader()
  if (!reader) throw new Error('Runner response did not include a readable stream.')

  const decoder = new TextDecoder()
  let buffer = ''
  let result: RunResult | undefined

  function readEvent(line: string) {
    if (!line.trim()) return
    const value: unknown = JSON.parse(line)
    if (result) throw new Error('Runner sent data after its final result.')
    if (isRunResult(value)) {
      result = value
      return
    }
    if (!isRunStreamEvent(value)) {
      throw new Error('Runner returned an invalid progress event.')
    }
    if (value.type === 'result') result = value.result
    else onProgress(value)
  }

  try {
    while (true) {
      const { value, done } = await reader.read()
      buffer += decoder.decode(value, { stream: !done })
      let newline = buffer.indexOf('\n')
      while (newline !== -1) {
        readEvent(buffer.slice(0, newline))
        buffer = buffer.slice(newline + 1)
        newline = buffer.indexOf('\n')
      }
      if (done) break
    }
    if (buffer) readEvent(buffer)
  } finally {
    reader.releaseLock()
  }

  if (!result) throw new Error('Runner stream ended without a final result.')
  return result
}
