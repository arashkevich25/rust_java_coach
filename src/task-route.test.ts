import { describe, expect, it } from 'vitest'
import { getTaskIdFromPath, getTaskPath } from './task-route'

describe('task routes', () => {
  it('creates a URL for a task ID', () => {
    expect(getTaskPath('rust-max')).toBe('/task/rust-max')
    expect(getTaskPath('task with spaces')).toBe('/task/task%20with%20spaces')
  })

  it('parses singular and plural task paths', () => {
    expect(getTaskIdFromPath('/task/rust-max')).toBe('rust-max')
    expect(getTaskIdFromPath('/tasks/java-max/')).toBe('java-max')
    expect(getTaskIdFromPath('/tasks/rust%2Dmax')).toBe('rust-max')
  })

  it('does not parse unrelated or malformed paths as task routes', () => {
    expect(getTaskIdFromPath('/')).toBeNull()
    expect(getTaskIdFromPath('/roadmap/rust-max')).toBeNull()
    expect(getTaskIdFromPath('/task/%E0%A4%A')).toBeNull()
  })
})
