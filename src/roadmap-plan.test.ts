import { describe, expect, it } from 'vitest'
import { exercises } from './curriculum'
import { isRoadmapStageUnlocked, roadmapStages } from './roadmap-plan'

describe('personal roadmap progression', () => {
  it('unlocks a stage only after every task in the previous stage is complete', () => {
    const stages = roadmapStages.Rust
    const firstStageTaskIds = stages[0].tasks.map((task) => task.id)

    expect(isRoadmapStageUnlocked(stages, [], 0)).toBe(true)
    expect(isRoadmapStageUnlocked(stages, firstStageTaskIds.slice(0, -1), 1)).toBe(false)
    expect(isRoadmapStageUnlocked(stages, firstStageTaskIds, 1)).toBe(true)
  })

  it('does not unlock an invalid stage index', () => {
    expect(isRoadmapStageUnlocked(roadmapStages.Java, [], -1)).toBe(false)
    expect(isRoadmapStageUnlocked(roadmapStages.Java, [], roadmapStages.Java.length)).toBe(false)
  })

  it('links the Java input-validation task to a Java practice exercise', () => {
    const task = roadmapStages.Java[0].tasks[0]
    const relatedExercise = exercises.find(
      (exercise) => exercise.id === task.relatedExerciseId,
    )

    expect(relatedExercise?.language).toBe('Java')
  })
})
