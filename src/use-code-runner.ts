import { useEffect, useRef, useState } from 'react'
import type { Exercise } from './curriculum'
import { readRunStream } from './run-stream'
import type { RunResult } from './runner'

interface ConsoleRun {
  id: number
  output: string
}

const labels: Record<RunResult['status'], string> = {
  passed: 'Tests passed',
  failed: 'Tests failed',
  compile_error: 'Compilation failed',
  timeout: 'Time limit exceeded',
  output_limit: 'Output limit reached',
  unavailable: 'Runner unavailable',
  cancelled: 'Cancelled',
  error: 'Request failed',
}

export function useCodeRunner(exercise: Exercise, code: string) {
  const [trusted, setTrusted] = useState(false)
  const [running, setRunning] = useState(false)
  const [runs, setRuns] = useState<ConsoleRun[]>([])
  const [liveOutput, setLiveOutput] = useState('')
  const controller = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const sequence = useRef(0)
  const liveOutputRef = useRef('')

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
    }
  }, [])

  function appendOutput(output: string) {
    liveOutputRef.current += output
    if (mounted.current) setLiveOutput(liveOutputRef.current)
  }

  async function run() {
    if (controller.current || !trusted || !code.trim()) return
    const request = new AbortController()
    controller.current = request
    setRunning(true)
    liveOutputRef.current = ''
    setLiveOutput('')
    let timedOut = false
    const timer = setTimeout(() => {
      timedOut = true
      request.abort()
    }, 35_000)
    const started = Date.now()
    let result: RunResult
    let receivedProgress = false
    try {
      const response = await fetch('/api/run', {
        method: 'POST',
        headers: {
          Accept: 'application/x-ndjson',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ exerciseId: exercise.id, code, trusted: true }),
        signal: request.signal,
      })
      result = await readRunStream(response, event => {
        receivedProgress = true
        const output = event.type === 'phase'
          ? `\n[${event.phase}] ${event.message}\n`
          : event.output
        appendOutput(output)
      })
    } catch (error) {
      const status = request.signal.aborted
        ? timedOut ? 'timeout' : 'cancelled'
        : error instanceof TypeError ? 'unavailable' : 'error'
      result = {
        status,
        durationMs: Date.now() - started,
        logs: [{
          phase: 'system',
          exitCode: null,
          durationMs: Date.now() - started,
          output: request.signal.aborted
            ? timedOut ? 'The runner did not respond within 35 seconds.' : 'Run cancelled.'
            : error instanceof TypeError
              ? `Could not reach the local runner. Start "npm run runner" in a separate terminal, then try again.\n${error.message}`
              : `The local runner returned an invalid response.\n${error instanceof Error ? error.message : String(error)}`,
        }],
      }
    } finally {
      clearTimeout(timer)
      controller.current = null
    }

    if (!mounted.current) return
    const systemOutput = result.logs
      .filter(log => log.phase === 'system')
      .map(log => log.output)
      .join('\n')
    const resultOutput = receivedProgress
      ? liveOutputRef.current
      : result.logs
        .filter(log => log.phase !== 'system')
        .map(log => log.output)
        .filter(Boolean)
        .join('\n')
    const summary = `\n[${labels[result.status]} · ${(result.durationMs / 1000).toFixed(2)}s]\n`
    const output = `${resultOutput}${systemOutput ? `\n${systemOutput}\n` : ''}${summary}`
    setRuns(previous => [{ id: ++sequence.current, output }, ...previous].slice(0, 5))
    liveOutputRef.current = ''
    setLiveOutput('')
    setRunning(false)
  }

  function clearLog() {
    if (running) return
    setRuns([])
    liveOutputRef.current = ''
    setLiveOutput('')
  }

  function cancel() {
    controller.current?.abort()
  }

  const output = [
    ...runs.slice().reverse().map(run => run.output),
    liveOutput,
  ].filter(Boolean).join('\n')

  return { trusted, setTrusted, running, output, run, cancel, clearLog }
}
