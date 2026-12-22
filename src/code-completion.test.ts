import { describe, expect, it } from 'vitest'
import { getCodeCompletion } from './code-completion'

describe('code completion', () => {
  it('suggests challenge APIs for a Rust prefix and replaces the whole word', () => {
    const completion = getCodeCompletion(
      'Rust',
      ['iter()', 'max()', 'copied()'],
      'values.maxtail',
      'values.ma'.length,
    )

    expect(completion.prefix).toBe('ma')
    expect(completion.start).toBe(7)
    expect(completion.end).toBe(14)
    expect(completion.suggestions[0]).toMatchObject({
      label: 'max',
      insertText: 'max()',
    })
  })

  it('offers language-specific Java types and suppresses short prefixes', () => {
    const completion = getCodeCompletion(
      'Java',
      ['OptionalInt.of()', 'Arrays.stream()'],
      'OptionalI',
      'OptionalI'.length,
    )
    const shortPrefix = getCodeCompletion('Java', [], 'p', 1)

    expect(completion.suggestions[0]).toMatchObject({
      label: 'OptionalInt',
      insertText: 'OptionalInt',
    })
    expect(shortPrefix.suggestions).toEqual([])
  })

  it('suggests members from the declared receiver type', () => {
    const sliceCode = 'fn maximum(values: &[i32]) -> Option<i32> {\n    values.'
    const iteratorCode = `${sliceCode}iter().ma`
    const sliceSuggestions = getCodeCompletion(
      'Rust',
      ['iter()', 'max()', 'copied()'],
      sliceCode,
      sliceCode.length,
    )
    const iteratorSuggestions = getCodeCompletion(
      'Rust',
      ['iter()', 'max()', 'copied()'],
      iteratorCode,
      iteratorCode.length,
    )

    expect(sliceSuggestions.suggestions.map(({ label }) => label)).toContain(
      'iter',
    )
    expect(sliceSuggestions.suggestions.map(({ label }) => label)).not.toContain(
      'max',
    )
    expect(iteratorSuggestions.suggestions[0]).toMatchObject({
      label: 'max',
      insertText: 'max()',
    })
  })

  it('suggests Java members from array and collection types', () => {
    const arrayCode = 'class Solution { static int sum(int[] values) { values.'
    const listCode =
      'class Solution { static void sum(List<Integer> values) { values.'
    const arraySuggestions = getCodeCompletion(
      'Java',
      [],
      arrayCode,
      arrayCode.length,
    )
    const listSuggestions = getCodeCompletion(
      'Java',
      [],
      listCode,
      listCode.length,
    )

    expect(arraySuggestions.suggestions.map(({ label }) => label)).toContain(
      'length',
    )
    expect(listSuggestions.suggestions.map(({ label }) => label)).toContain(
      'size',
    )
    expect(listSuggestions.suggestions.map(({ label }) => label)).toContain(
      'stream',
    )
  })
})
