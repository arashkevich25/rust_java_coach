import { describe, expect, it } from 'vitest'
import { exercises } from './curriculum'
import { getPreparationReading, preparationReading } from './preparation'

describe('pre-task documentation', () => {
  it('curates concept reading for every current task without obsolete entries', () => {
    expect(Object.keys(preparationReading).sort()).toEqual(exercises.map(exercise => exercise.id).sort())
    for (const exercise of exercises) {
      const reading = getPreparationReading(exercise)
      expect(reading[0].url).toBe(exercise.docs)
      expect(reading.length, exercise.id).toBeGreaterThanOrEqual(2)
      expect(new Set(reading.map(resource => resource.url)).size).toBe(reading.length)
      for (const resource of reading) {
        expect(resource.title.trim(), exercise.id).not.toBe('')
        const url = new URL(resource.url)
        expect(url.protocol).toBe('https:')
        expect(url.hostname).toBe(exercise.language === 'Rust' ? 'doc.rust-lang.org' : 'docs.oracle.com')
      }
    }
  })

  it('pairs task APIs with concepts needed for advanced implementations', () => {
    const readingFor = (id: string) => getPreparationReading(exercises.find(exercise => exercise.id === id)!)
    expect(readingFor('java-future-merge').map(resource => resource.title))
      .toEqual(expect.arrayContaining(['Java 17: composing asynchronous stages', 'Java 17: executor lifecycle and shutdown']))
    expect(readingFor('rust-scoped-sum').map(resource => resource.title))
      .toContain('Rust Book: references and borrowing')
    expect(readingFor('java-prefix-iterator').map(resource => resource.title))
      .toContain('Java 17: the iterator consumption contract')
  })

  it('deduplicates a concept link when it is already the task reference', () => {
    const exercise = exercises.find(exercise => exercise.id === 'java-binary-search')!
    const reading = getPreparationReading(exercise)
    expect(reading.filter(resource => resource.url === exercise.docs)).toHaveLength(1)
    expect(reading.map(resource => resource.title)).toContain('Java tutorial: for loops and array traversal')
  })
})
