import { exercises } from './curriculum'
import { roadmapStages } from './roadmap-plan'

export interface Progress {
  completed: string[]
  drafts: Record<string, string>
  roadmapCompleted: string[]
}

export const emptyProgress: Progress = {
  completed: [],
  drafts: {},
  roadmapCompleted: [],
}
export const storageKey = 'syntax-practice-v1'

export function parseProgress(raw: string | null): Progress {
  if (raw === null) {
    return { completed: [], drafts: {}, roadmapCompleted: [] }
  }
  const value: unknown = JSON.parse(raw)
  if (
    !value ||
    typeof value !== 'object' ||
    !('completed' in value) ||
    !Array.isArray(value.completed) ||
    !value.completed.every((id) => typeof id === 'string') ||
    !('drafts' in value) ||
    !value.drafts ||
    typeof value.drafts !== 'object' ||
    Array.isArray(value.drafts) ||
    !Object.values(value.drafts).every((draft) => typeof draft === 'string')
  ) {
    throw new Error('Saved progress has an invalid format.')
  }
  const roadmapCompleted =
    'roadmapCompleted' in value ? value.roadmapCompleted : []
  if (
    !Array.isArray(roadmapCompleted) ||
    !roadmapCompleted.every((id) => typeof id === 'string')
  ) {
    throw new Error('Saved progress has an invalid format.')
  }
  const knownIds = new Set(exercises.map((exercise) => exercise.id))
  const knownRoadmapTaskIds = new Set(
    Object.values(roadmapStages).flatMap((stages) =>
      stages.flatMap((stage) => stage.tasks.map((task) => task.id)),
    ),
  )
  const drafts: Record<string, string> = {}
  for (const [id, draft] of Object.entries(value.drafts)) {
    if (knownIds.has(id) && typeof draft === 'string') drafts[id] = draft
  }
  return {
    completed: [...new Set(value.completed.filter((id) => knownIds.has(id)))],
    drafts,
    roadmapCompleted: [
      ...new Set(roadmapCompleted.filter((id) => knownRoadmapTaskIds.has(id))),
    ],
  }
}
