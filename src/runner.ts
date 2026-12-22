export const runStatuses = [
  'passed', 'failed', 'compile_error', 'timeout', 'output_limit',
  'unavailable', 'cancelled', 'error',
] as const

export type RunStatus = typeof runStatuses[number]
export interface RunLog {
  phase: 'compile' | 'tests' | 'system'
  output: string
  exitCode: number | null
  durationMs: number
}
export interface RunResult {
  status: RunStatus
  logs: RunLog[]
  durationMs: number
}

export type RunProgressEvent =
  | { type: 'phase'; phase: 'compile' | 'tests'; message: string }
  | { type: 'output'; phase: 'compile' | 'tests'; output: string }

export type RunStreamEvent =
  | RunProgressEvent
  | { type: 'result'; result: RunResult }

export function isRunResult(value: unknown): value is RunResult {
  if (!value || typeof value !== 'object') return false
  if (!('status' in value) || !runStatuses.some(status => status === value.status) ||
      !('durationMs' in value) || typeof value.durationMs !== 'number' ||
      !('logs' in value) || !Array.isArray(value.logs)) return false
  return value.logs.every(log => log && typeof log === 'object' &&
    ['compile', 'tests', 'system'].includes(log.phase) &&
    typeof log.output === 'string' &&
    (log.exitCode === null || typeof log.exitCode === 'number') &&
    typeof log.durationMs === 'number')
}

export function isRunStreamEvent(value: unknown): value is RunStreamEvent {
  if (!value || typeof value !== 'object' || !('type' in value)) return false
  if (value.type === 'result') {
    return 'result' in value && isRunResult(value.result)
  }
  if ((value.type === 'phase' || value.type === 'output') && 'phase' in value) {
    return (value.phase === 'compile' || value.phase === 'tests') &&
      (value.type === 'phase'
        ? 'message' in value && typeof value.message === 'string'
        : 'output' in value && typeof value.output === 'string')
  }
  return false
}
