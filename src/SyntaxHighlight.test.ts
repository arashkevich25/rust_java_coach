import { describe, expect, it } from 'vitest'
import { tokenizeCode } from './SyntaxHighlight'

describe('code syntax highlighting', () => {
  it('recognizes Rust keywords, macros, types, strings, and comments', () => {
    const tokens = tokenizeCode(
      'fn main() { let value: Option<i32> = Some(3); println!("ready"); // done',
      'Rust',
    )

    expect(tokens).toContainEqual({ text: 'fn', kind: 'keyword' })
    expect(tokens).toContainEqual({ text: 'Option', kind: 'type' })
    expect(tokens).toContainEqual({ text: 'println', kind: 'macro' })
    expect(tokens).toContainEqual({ text: '"ready"', kind: 'string' })
    expect(tokens).toContainEqual({ text: '// done', kind: 'comment' })
  })

  it('recognizes Java keywords, annotations, types, and numbers', () => {
    const tokens = tokenizeCode(
      '@Override public int count() { return 12; }',
      'Java',
    )

    expect(tokens).toContainEqual({ text: '@Override', kind: 'annotation' })
    expect(tokens).toContainEqual({ text: 'public', kind: 'keyword' })
    expect(tokens).toContainEqual({ text: 'int', kind: 'type' })
    expect(tokens).toContainEqual({ text: 'count', kind: 'function' })
    expect(tokens).toContainEqual({ text: '12', kind: 'number' })
  })
})
