import { access } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { describe, expect, it, vi } from 'vitest'
import { exercises } from '../src/curriculum.ts'
import { execute, runExercise } from './runner.ts'
import type { Command } from './runner.ts'

describe('local Rust and Java execution', () => {
  it.each(exercises)('compiles and runs the $id reference against its checks', async exercise => {
    const result = await runExercise(exercise, exercise.solution)
    expect(result.status, JSON.stringify(result.logs)).toBe('passed')
    expect(result.logs.map(log => log.phase)).toEqual(['compile', 'tests'])
    expect(result.logs[1].output).toMatch(/test result: ok|tests passed/)
  }, 30_000)

  it('surfaces real compiler diagnostics without running invalid Rust', async () => {
    const result = await runExercise(exercises[0], 'not valid Rust')
    expect(result.status).toBe('compile_error')
    expect(result.logs).toHaveLength(1)
    expect(result.logs[0].output).toContain('error')
  })

  it('reports failing assertions and preserves debugging output', async () => {
    const result = await runExercise(exercises[0],
      'fn maximum(_: &[i32]) -> Option<i32> { println!("debug output"); Some(0) }')
    expect(result.status).toBe('failed')
    expect(result.logs[1].output).toContain('debug output')
    expect(result.logs[1].output).toContain('FAILED')
  })

  it('surfaces Java runtime exceptions in the test log', async () => {
    const exercise = exercises.find(item => item.id === 'java-max')!
    const result = await runExercise(exercise,
      'class Solution { static java.util.OptionalInt maximum(int[] values) { throw new IllegalStateException("example failure"); } }')
    expect(result.status).toBe('failed')
    expect(result.logs[1].output).toContain('IllegalStateException: example failure')
  }, 10_000)

  it('cleans the temporary directory even if compilation fails', async () => {
    let directory = ''
    const command: Command = vi.fn(async (_binary, _args, options) => {
      directory = options.cwd
      return { exitCode: 1, output: 'compiler error', durationMs: 1 }
    })
    await runExercise(exercises[0], exercises[0].starter, undefined, command)
    await expect(access(directory)).rejects.toThrow()
    expect(command).toHaveBeenCalledTimes(1)
  })

  it('streams compile and test output as each phase runs', async () => {
    const progress: Array<{ type: string; phase?: string; message?: string; output?: string }> = []
    const command: Command = vi.fn(async (_binary, _args, options) => {
      options.onOutput?.('live output')
      return { exitCode: 0, output: 'complete output', durationMs: 1 }
    })

    const result = await runExercise(
      exercises[0],
      exercises[0].solution,
      undefined,
      command,
      event => progress.push(event),
    )

    expect(result.status).toBe('passed')
    expect(progress).toEqual([
      { type: 'phase', phase: 'compile', message: 'Compiling Rust checks…' },
      { type: 'output', phase: 'compile', output: 'live output' },
      { type: 'phase', phase: 'tests', message: 'Running checks…' },
      { type: 'output', phase: 'tests', output: 'live output' },
    ])
  })
})

describe('process lifecycle limits', () => {
  it('keeps partial stdout and stderr lines intact while streaming', async () => {
    const chunks: string[] = []
    const result = await execute(process.execPath, [
      '-e',
      `process.stderr.write("debug: -");
       setTimeout(() => {
         process.stdout.write("TESTST\\n");
         setTimeout(() => process.stderr.write("1\\n"), 50);
       }, 50);`,
    ], {
      cwd: tmpdir(),
      timeoutMs: 3_000,
      onOutput: chunk => chunks.push(chunk),
    })

    expect(result.exitCode).toBe(0)
    expect(result.output).toContain('debug: -1\n')
    expect(result.output).toContain('TESTST\n')
    expect(chunks.join('')).toBe(result.output)
  })

  it('preserves split UTF-8 output and flushes unterminated lines on exit', async () => {
    const chunks: string[] = []
    const result = await execute(process.execPath, [
      '-e',
      `process.stdout.write(Buffer.from([0xc3]));
       setTimeout(() => process.stdout.write(Buffer.from([0xa9])), 50);`,
    ], {
      cwd: tmpdir(),
      timeoutMs: 3_000,
      onOutput: chunk => chunks.push(chunk),
    })

    expect(result.exitCode).toBe(0)
    expect(result.output).toBe('é')
    expect(chunks.join('')).toBe('é')
  })

  it('stops a process at the wall-clock deadline', async () => {
    const result = await execute(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {
      cwd: tmpdir(), timeoutMs: 150,
    })
    expect(result.reason).toBe('timeout')
    expect(result.durationMs).toBeLessThan(3_000)
  })

  it('bounds noisy stdout and records the output limit', async () => {
    const result = await execute(process.execPath, ['-e', 'process.stdout.write("x".repeat(100000))'], {
      cwd: tmpdir(), timeoutMs: 3_000,
    })
    expect(result.reason).toBe('output_limit')
    expect(Buffer.byteLength(result.output)).toBeLessThan(33_000)
  })

  it('forwards process output before the command completes', async () => {
    const chunks: string[] = []
    let completed = false
    const result = await execute(process.execPath, [
      '-e',
      'process.stdout.write("started\\n"); setTimeout(() => process.stdout.write("finished\\n"), 100)',
    ], {
      cwd: tmpdir(),
      timeoutMs: 3_000,
      onOutput: chunk => {
        expect(completed).toBe(false)
        chunks.push(chunk)
      },
    })
    completed = true

    expect(result.exitCode).toBe(0)
    expect(chunks.join('')).toContain('started')
    expect(chunks.join('')).toContain('finished')
  })

  it('cancels a running process', async () => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 150)
    try {
      const result = await execute(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {
        cwd: tmpdir(), timeoutMs: 3_000, signal: controller.signal,
      })
      expect(result.reason).toBe('cancelled')
    } finally { clearTimeout(timer) }
  })

  it('reports a missing compiler explicitly', async () => {
    const result = await execute('syntax-nonexistent-compiler', [], {
      cwd: tmpdir(), timeoutMs: 1_000,
    })
    expect(result.reason).toBe('unavailable')
    expect(result.output).toContain('Unable to start')
  })
})
