import { spawn } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { StringDecoder } from 'node:string_decoder'
import type { Exercise } from '../src/curriculum.ts'
import type { RunLog, RunResult } from '../src/runner.ts'
import type { RunProgressEvent } from '../src/runner.ts'
import { buildHarness } from './harness.ts'

export interface CommandResult {
  exitCode: number | null
  output: string
  durationMs: number
  reason?: 'timeout' | 'output_limit' | 'cancelled' | 'unavailable'
}
interface CommandOptions {
  cwd: string
  timeoutMs: number
  signal?: AbortSignal
  onOutput?: (output: string) => void
}
export type Command = (binary: string, args: string[], options: CommandOptions) => Promise<CommandResult>

export const execute: Command = (binary, args, { cwd, timeoutMs, signal, onOutput }) => {
  const started = Date.now()
  return new Promise(resolve => {
    if (signal?.aborted) {
      resolve({ exitCode: null, output: 'Run cancelled.', durationMs: 0, reason: 'cancelled' })
      return
    }
    const env: NodeJS.ProcessEnv = {}
    for (const key of ['PATH', 'HOME', 'USER', 'JAVA_HOME', 'RUSTUP_HOME', 'RUSTUP_TOOLCHAIN', 'CARGO_HOME', 'SystemRoot']) {
      if (process.env[key]) env[key] = process.env[key]
    }
    env.TMPDIR = cwd
    const child = spawn(binary, args, {
      cwd, env, detached: process.platform !== 'win32',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let output = ''
    let bytes = 0
    let reason: CommandResult['reason']
    const killGroup = () => {
      if (!child.pid) return
      try {
        if (process.platform === 'win32') child.kill('SIGKILL')
        else process.kill(-child.pid, 'SIGKILL')
      } catch (error) {
        if (!(error && typeof error === 'object' && 'code' in error && error.code === 'ESRCH')) {
          console.error('Unable to stop local runner process:', error)
          output += '\nWarning: unable to stop the runner process. Check the local server log.'
        }
      }
    }
    const stop = (why: CommandResult['reason']) => {
      if (reason) return
      reason = why
      killGroup()
    }
    const publish = (text: string) => {
      output += text
      if (text) onOutput?.(text)
    }
    const captureStream = (stream: NodeJS.ReadableStream) => {
      const decoder = new StringDecoder('utf8')
      let pending = ''
      stream.on('data', (chunk: Buffer) => {
        const remaining = Math.max(0, 32_768 - bytes)
        pending += decoder.write(chunk.subarray(0, remaining))
        bytes += chunk.length
        const newline = pending.lastIndexOf('\n')
        if (newline !== -1) {
          publish(pending.slice(0, newline + 1))
          pending = pending.slice(newline + 1)
        }
        if (bytes > 32_768) stop('output_limit')
      })
      stream.on('end', () => {
        publish(pending + decoder.end())
      })
    }
    // Keep incomplete lines separate so stderr cannot split a stdout line (or vice versa).
    captureStream(child.stdout)
    captureStream(child.stderr)
    const timer = setTimeout(() => stop('timeout'), timeoutMs)
    const cancel = () => stop('cancelled')
    signal?.addEventListener('abort', cancel, { once: true })
    if (signal?.aborted) cancel()
    child.on('error', error => {
      reason = 'unavailable'
      output += `\nUnable to start ${binary}: ${error.message}`
    })
    child.on('close', exitCode => {
      clearTimeout(timer)
      signal?.removeEventListener('abort', cancel)
      killGroup()
      if (reason) output += `\n[${reason === 'output_limit' ? 'Output stopped at 32 KiB' : reason}]`
      resolve({ exitCode, output, durationMs: Date.now() - started, reason })
    })
  })
}

export async function runExercise(
  exercise: Exercise,
  code: string,
  signal?: AbortSignal,
  command: Command = execute,
  onProgress?: (event: RunProgressEvent) => void,
): Promise<RunResult> {
  const started = Date.now()
  const logs: RunLog[] = []
  const result = (status: RunResult['status']): RunResult => ({ status, logs, durationMs: Date.now() - started })
  const directory = await mkdtemp(join(tmpdir(), 'syntax-run-'))
  try {
    const files = buildHarness(exercise, code)
    for (const [file, contents] of Object.entries(files)) {
      await writeFile(join(directory, file), contents, { mode: 0o600 })
    }
    const compileArgs = exercise.language === 'Rust'
      ? ['--edition=2021', '--test', 'solution.rs', '-o', join(directory, 'checks')]
      : ['-J-XX:ActiveProcessorCount=1', '-J-Xmx256m', '--release', '17', '-encoding', 'UTF-8', '-d', directory, 'Solution.java', 'Runner.java']
    onProgress?.({ type: 'phase', phase: 'compile', message: `Compiling ${exercise.language} checks…` })
    const compiled = await command(exercise.language === 'Rust' ? 'rustc' : 'javac', compileArgs, {
      cwd: directory,
      timeoutMs: 20_000,
      signal,
      onOutput: output => onProgress?.({ type: 'output', phase: 'compile', output }),
    })
    logs.push({ phase: 'compile', ...compiled, output: compiled.output || (compiled.exitCode === 0 ? 'Compilation successful.' : 'Compiler exited without diagnostics.') })
    if (compiled.reason === 'unavailable') {
      logs.push({ phase: 'system', output: `Install ${exercise.language === 'Rust' ? 'Rust with rustup (rustc)' : 'JDK 17+ (javac and java)'} and ensure it is available on the runner's PATH. Restart npm run runner after installation.`, exitCode: null, durationMs: 0 })
    }
    if (compiled.reason) return result(compiled.reason)
    if (compiled.exitCode !== 0) return result('compile_error')

    const runArgs = exercise.language === 'Rust'
      ? ['--nocapture', '--test-threads=1']
      : ['-XX:ActiveProcessorCount=1', '-Xmx128m', '-Xss512k', '-ea', '-cp', directory, 'Runner']
    onProgress?.({ type: 'phase', phase: 'tests', message: 'Running checks…' })
    const ran = await command(exercise.language === 'Rust' ? join(directory, 'checks') : 'java', runArgs, {
      cwd: directory,
      timeoutMs: 5_000,
      signal,
      onOutput: output => onProgress?.({ type: 'output', phase: 'tests', output }),
    })
    logs.push({ phase: 'tests', ...ran, output: ran.output || 'Process exited without output.' })
    if (ran.reason) return result(ran.reason)
    return result(ran.exitCode === 0 ? 'passed' : 'failed')
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
}
