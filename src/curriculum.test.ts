import { describe, expect, it } from 'vitest'
import { exercises, filterExercises, levels } from './curriculum'
import { parseProgress } from './progress'
import { javaRoadmapExercises } from './java-roadmap'

describe('learning path', () => {
  it('offers actionable exercises at every mastery level in both languages', () => {
    for (const language of ['Rust', 'Java'] as const) {
      for (const level of levels) {
        const track = filterExercises(language, level, '')
        expect(track.length).toBeGreaterThan(0)
        for (const exercise of track) {
          expect(exercise.options[exercise.answer]).toBeTruthy()
          expect(exercise.solution).not.toEqual(exercise.starter)
          expect(exercise.apis.length).toBeGreaterThan(0)
        }
      }
    }
    expect(new Set(exercises.map((exercise) => exercise.id)).size).toBe(
      exercises.length,
    )
  })

  it('searches APIs and categories without leaking other languages or levels', () => {
    expect(
      filterExercises('Rust', 'Medium', '  HASH MAPS  ').map(
        (exercise) => exercise.id,
      ),
    ).toEqual(['rust-frequency'])
    expect(
      filterExercises('Java', 'Beginner', 'iteration').map(
        (exercise) => exercise.id,
      ),
    ).toEqual(['java-max'])
    expect(filterExercises('Java', 'Expert', 'unavailable')).toEqual([])
  })

  it('keeps roadmap coverage alongside paired DSA tasks at every level', () => {
    const rustTotals = { Beginner: 7, Medium: 8, Senior: 8, Expert: 7 }
    for (const level of levels) {
      const rust = filterExercises('Rust', level, '')
      expect(rust).toHaveLength(rustTotals[level])
      expect(rust.every(exercise => (exercise.roadmapTopics?.length ?? 0) > 0)).toBe(true)
      const java = filterExercises('Java', level, '')
      expect(java).toHaveLength(rustTotals[level])
      expect(java.every(exercise => (exercise.roadmapTopics?.length ?? 0) > 0)).toBe(true)
      expect(javaRoadmapExercises.filter(exercise => exercise.level === level)).toHaveLength(4)
    }
  })

  it('finds roadmap concepts as well as API names', () => {
    expect(filterExercises('Rust', 'Medium', 'borrow checker').map(exercise => exercise.id))
      .toEqual(['rust-longest-word'])
    expect(filterExercises('Rust', 'Expert', 'macros').map(exercise => exercise.id))
      .toEqual(['rust-macro-lcs'])
    expect(filterExercises('Java', 'Expert', 'macros')).toEqual([])
    expect(filterExercises('Java', 'Medium', 'stream api').map(exercise => exercise.id))
      .toEqual(['java-longest-word'])
    expect(filterExercises('Java', 'Expert', 'functional composition').map(exercise => exercise.id))
      .toEqual(['java-future-merge'])
    expect(filterExercises('Java', 'Senior', 'iterator').map(exercise => exercise.id))
      .toEqual(['java-prefix-iterator'])
  })

  describe('Java roadmap progress compatibility', () => {
    it('retains existing Java drafts and completion alongside new roadmap tasks', () => {
      expect(parseProgress(JSON.stringify({
        completed: ['java-max', 'java-binary-search', 'java-prefix-iterator'],
        drafts: { 'java-max': 'existing draft', 'java-lcs': 'new draft' },
      }))).toEqual({
        completed: ['java-max', 'java-binary-search', 'java-prefix-iterator'],
        drafts: { 'java-max': 'existing draft', 'java-lcs': 'new draft' },
        roadmapCompleted: [],
      })
    })
  })
})

describe('persistent progress', () => {
  it('restores drafts, deduplicates completion, and drops obsolete exercise IDs', () => {
    expect(
      parseProgress(
        JSON.stringify({
          completed: ['rust-max', 'rust-max', 'obsolete'],
          drafts: {
            'rust-max': 'my code',
            'java-max': 'java code',
            obsolete: 'old code',
          },
        }),
      ),
    ).toEqual({
      completed: ['rust-max'],
      drafts: { 'rust-max': 'my code', 'java-max': 'java code' },
      roadmapCompleted: [],
    })
  })

  it('restores only known roadmap task IDs and ignores duplicates', () => {
    expect(
      parseProgress(JSON.stringify({
        completed: [],
        drafts: {},
        roadmapCompleted: [
          'rust-plan-parse-input',
          'rust-plan-parse-input',
          'obsolete-roadmap-task',
        ],
      })),
    ).toEqual({
      completed: [],
      drafts: {},
      roadmapCompleted: ['rust-plan-parse-input'],
    })
  })

  it('starts fresh only when no saved data exists', () => {
    expect(parseProgress(null)).toEqual({
      completed: [],
      drafts: {},
      roadmapCompleted: [],
    })
  })

  it.each([
    'broken',
    '{}',
    '{"completed":[7],"drafts":{}}',
    '{"completed":[],"drafts":[]}',
    '{"completed":[],"drafts":{"rust-max":false}}',
    '{"completed":[],"drafts":{},"roadmapCompleted":[7]}',
  ])(
    'reports invalid saved data instead of treating it as success: %s',
    (raw) => {
      expect(() => parseProgress(raw)).toThrow()
    },
  )
})
