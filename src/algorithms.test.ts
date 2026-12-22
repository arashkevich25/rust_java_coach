import { describe, expect, it } from 'vitest'
import { algorithms, filterAlgorithms, getAlgorithm } from './algorithms'
import { exercises } from './curriculum'
import { dsaExercises } from './dsa-exercises'
import { javaRoadmapExercises } from './java-roadmap'

describe('algorithm-first curriculum', () => {
  it('connects each of the six new algorithms to runnable exercises in both languages', () => {
    for (const id of ['binary-search', 'two-sum', 'sliding-window', 'merge-sort', 'coin-change', 'union-find']) {
      const algorithm = algorithms.find(item => item.id === id)!
      const implementations = dsaExercises.filter(exercise => algorithm.exerciseIds.includes(exercise.id))
      expect(implementations.map(exercise => exercise.language)).toEqual(['Rust', 'Java'])
    }
    for (const exercise of dsaExercises) expect(getAlgorithm(exercise.id)).toBeDefined()
  })

  it('keeps every catalog task linked to a real exercise with an unambiguous algorithm', () => {
    const ids = new Set(exercises.map(exercise => exercise.id))
    const mapped = algorithms.flatMap(algorithm => algorithm.exerciseIds)
    expect(mapped.every(id => ids.has(id))).toBe(true)
    expect(new Set(mapped).size).toBe(mapped.length)
  })

  it('makes every new Java roadmap task discoverable through its DSA algorithm', () => {
    for (const exercise of javaRoadmapExercises) {
      expect(getAlgorithm(exercise.id), exercise.id).toBeDefined()
    }
    const java = exercises.filter(exercise => exercise.language === 'Java')
    for (const id of ['prefix-sums', 'dfs', 'lcs', 'palindrome', 'sort-dedup', 'ordered-range', 'merge-chunks']) {
      expect(filterAlgorithms(java).some(item => item.algorithm.id === id), id).toBe(true)
    }
  })

  it('finds algorithms across mastery levels within the selected language', () => {
    const java = exercises.filter(exercise => exercise.language === 'Java')
    expect(filterAlgorithms(java, 'binary search').map(item => item.exercises.map(exercise => exercise.id)))
      .toEqual([['java-binary-search']])
    expect(filterAlgorithms(java, 'BFS').map(item => item.exercises.map(exercise => exercise.id)))
      .toEqual([['java-bfs']])
    expect(filterAlgorithms(java, 'not-an-algorithm')).toEqual([])
  })

  it('combines topic and mastery filters without hiding other levels by default', () => {
    const rust = exercises.filter(exercise => exercise.language === 'Rust')
    expect(filterAlgorithms(rust, '', 'Dynamic programming').map(item => item.algorithm.id))
      .toEqual(['coin-change', 'lcs'])
    expect(filterAlgorithms(rust, '', 'Dynamic programming', 'Senior').map(item => item.algorithm.id))
      .toEqual(['coin-change'])
    expect(filterAlgorithms(rust, 'BFS', 'All', 'Beginner')).toEqual([])
  })
})
