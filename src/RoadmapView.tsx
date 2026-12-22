import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, ExternalLink, Lock, MapPin, X } from 'lucide-react'
import type { Language } from './curriculum'
import { isRoadmapStageUnlocked, roadmapStages } from './roadmap-plan'
import type { RoadmapTask } from './roadmap-plan'

interface Props {
  language: Language
  completed: string[]
  onToggleTask: (taskId: string) => void
  onOpenExercise: (exerciseId: string) => void
}

export default function RoadmapView({
  language,
  completed,
  onToggleTask,
  onOpenExercise,
}: Props) {
  const [selectedTask, setSelectedTask] = useState<RoadmapTask | null>(null)
  const taskDialog = useRef<HTMLDialogElement>(null)
  const stages = roadmapStages[language]
  const roadmapUrl = `https://roadmap.sh/${language.toLowerCase()}`
  const nextTask = stages
    .flatMap((stage) => stage.tasks)
    .find((task) => !completed.includes(task.id))
  const currentStageIndex = nextTask
    ? stages.findIndex((stage) => stage.tasks.includes(nextTask))
    : stages.length - 1
  const selectedStageIndex = selectedTask
    ? stages.findIndex((stage) => stage.tasks.includes(selectedTask))
    : -1
  const selectedStage =
    selectedStageIndex >= 0 ? stages[selectedStageIndex] : undefined
  const selectedTaskComplete = selectedTask
    ? completed.includes(selectedTask.id)
    : false

  useEffect(() => {
    const dialog = taskDialog.current
    if (!dialog) return
    if (selectedTask && !dialog.open) dialog.showModal()
    else if (!selectedTask && dialog.open) dialog.close()
  }, [selectedTask])

  const stageTarget = (index: number) => {
    const stage = stages[index]
    if (!stage) return '#roadmap-stages'

    const firstIncompleteTask = stage.tasks.find(
      (task) => !completed.includes(task.id),
    )
    const targetTask = firstIncompleteTask ?? stage.tasks[0]
    const unlocked = isRoadmapStageUnlocked(stages, completed, index)
    return unlocked && targetTask
      ? `#roadmap-task-${targetTask.id}`
      : `#roadmap-stage-${index}`
  }
  const mapStops = stages.map((_, index) => ({
    left: ((index + 0.5) / stages.length) * 100,
    top: index % 2 === 0 ? 68 : 32,
  }))
  const routePath = mapStops
    .map((stop, index) => {
      const x = stop.left * 10
      const y = stop.top * 1.4
      if (index === 0) return `M ${x} ${y}`
      const previous = mapStops[index - 1]
      if (!previous) return ''
      const previousX = previous.left * 10
      const previousY = previous.top * 1.4
      const controlX = (previousX + x) / 2
      return `C ${controlX} ${previousY}, ${controlX} ${y}, ${x} ${y}`
    })
    .join(' ')

  return (
    <div className="personal-roadmap">
      <div className="personal-roadmap-intro">
        <div>
          <strong>A personal path based on the {language} developer roadmap</strong>
          <p>
            Work through these original practice tasks in order. Complete every
            task in a stage to unlock the next one; your checkmarks are saved on
            this device.
          </p>
        </div>
        <div className="roadmap-intro-actions">
          {nextTask && (
            <a
              className="roadmap-continue-link"
              href={`#roadmap-task-${nextTask.id}`}
            >
              <MapPin size={14} /> Go to next task
            </a>
          )}
          <a href={roadmapUrl} target="_blank" rel="noreferrer">
            Official roadmap <ExternalLink size={14} />
          </a>
        </div>
      </div>
      <p className="roadmap-disclaimer">
        These app-created stages organize roadmap.sh topics for practice; they
        are not official roadmap levels. Completion is self-reviewed.
      </p>
      <div className="roadmap-map-overview" aria-label={`${language} roadmap map`}>
        <div
          className="roadmap-map-canvas"
          style={{ minWidth: `${Math.max(720, stages.length * 170)}px` }}
        >
          <div className="roadmap-map-track">
            <svg viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true">
              <path className="roadmap-route-base" d={routePath} />
              <path className="roadmap-route-dashes" d={routePath} />
            </svg>
            {stages.map((stage, index) => {
              const stageComplete = stage.tasks.every((task) =>
                completed.includes(task.id),
              )
              const isCurrent = index === currentStageIndex
              const unlocked = isRoadmapStageUnlocked(stages, completed, index)
              const stop = mapStops[index]
              return (
                <a
                  className={`roadmap-map-marker ${stageComplete ? 'is-complete' : ''} ${isCurrent ? 'is-current' : ''} ${unlocked ? '' : 'is-locked'}`}
                  href={stageTarget(index)}
                  key={stage.title}
                  style={{ left: `${stop.left}%`, top: `${stop.top}%` }}
                  aria-label={`Go to ${stage.title}`}
                >
                  {isCurrent ? (
                    <MapPin size={34} aria-hidden="true" />
                  ) : stageComplete ? (
                    <Check size={17} aria-hidden="true" />
                  ) : (
                    <Lock size={15} aria-hidden="true" />
                  )}
                </a>
              )
            })}
          </div>
          <div
            className="roadmap-map-labels"
            style={{
              gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))`,
            }}
          >
            {stages.map((stage, index) => {
              const isCurrent = index === currentStageIndex
              const stageComplete = stage.tasks.every((task) =>
                completed.includes(task.id),
              )
              return (
                <a
                  className={`roadmap-map-label ${isCurrent ? 'is-current' : ''} ${stageComplete ? 'is-complete' : ''}`}
                  href={stageTarget(index)}
                  key={stage.title}
                >
                  <span>{isCurrent ? 'YOU ARE HERE' : stageComplete ? 'COMPLETE' : 'LOCKED'}</span>
                  <strong>{stage.title}</strong>
                </a>
              )
            })}
          </div>
        </div>
      </div>
      <div className="roadmap-stages" id="roadmap-stages">
        {stages.map((stage, index) => {
          const unlocked = isRoadmapStageUnlocked(stages, completed, index)
          const completedCount = stage.tasks.filter((task) =>
            completed.includes(task.id),
          ).length
          const stageComplete = completedCount === stage.tasks.length

          return (
            <section
              className={`roadmap-stage ${unlocked ? '' : 'is-locked'} ${stageComplete ? 'is-complete' : ''}`}
              key={stage.title}
              aria-labelledby={`roadmap-stage-${index}`}
            >
              <div className="roadmap-stage-heading">
                <span className="roadmap-stage-number">0{index + 1}</span>
                <div>
                  <h3 id={`roadmap-stage-${index}`} tabIndex={-1}>
                    {stage.title}
                  </h3>
                  <p>{stage.summary}</p>
                </div>
                <span className="roadmap-stage-status">
                  {!unlocked ? (
                    <><Lock size={13} /> Locked</>
                  ) : stageComplete ? (
                    <><Check size={14} /> Complete</>
                  ) : (
                    `${completedCount}/${stage.tasks.length}`
                  )}
                </span>
              </div>
              <div className="roadmap-stage-tasks">
                {stage.tasks.map((task) => {
                  const taskComplete = completed.includes(task.id)
                  return (
                    <div
                      className={`roadmap-task ${taskComplete ? 'is-complete' : ''}`}
                      key={task.id}
                    >
                      <button
                        className="roadmap-task-toggle"
                        type="button"
                        disabled={!unlocked}
                        aria-label={`${taskComplete ? 'Mark incomplete' : 'Mark complete'}: ${task.title}`}
                        aria-pressed={taskComplete}
                        onClick={() => onToggleTask(task.id)}
                      >
                        <span className="roadmap-task-check" aria-hidden="true">
                          {taskComplete && <Check size={14} />}
                        </span>
                      </button>
                      <button
                        className="roadmap-task-open"
                        id={`roadmap-task-${task.id}`}
                        type="button"
                        disabled={!unlocked}
                        aria-haspopup="dialog"
                        onClick={() => setSelectedTask(task)}
                      >
                        <span className="roadmap-task-content">
                          <strong>
                            {task.title}
                            {task.id === nextTask?.id && (
                              <span className="roadmap-current-task">
                                <MapPin size={13} /> You are here
                              </span>
                            )}
                          </strong>
                          <span>{task.description}</span>
                          <span className="roadmap-task-topics">
                            {task.topics.map((topic) => (
                              <span key={topic}>{topic}</span>
                            ))}
                          </span>
                        </span>
                      </button>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
      <dialog
        className="roadmap-task-dialog"
        ref={taskDialog}
        aria-labelledby="roadmap-task-dialog-title"
        onCancel={() => setSelectedTask(null)}
        onClose={() => setSelectedTask(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            taskDialog.current?.close()
          }
        }}
      >
        {selectedTask && selectedStage && (
          <>
            <div className="roadmap-task-dialog-heading">
              <div>
                <p>
                  {language} · Stage {selectedStageIndex + 1}: {selectedStage.title}
                </p>
                <h2 id="roadmap-task-dialog-title">{selectedTask.title}</h2>
              </div>
              <button
                className="icon-button"
                type="button"
                aria-label="Close task"
                onClick={() => taskDialog.current?.close()}
              >
                <X size={20} />
              </button>
            </div>
            <div className="roadmap-task-dialog-content">
              <h3>Task</h3>
              <p>{selectedTask.description}</p>
              <strong>Focus topics</strong>
              <div className="roadmap-task-topics">
                {selectedTask.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
              <p className="roadmap-task-dialog-note">
                Work through this task in your own project, then mark it
                complete when you are ready.
              </p>
            </div>
            <div className="roadmap-task-dialog-actions">
              {selectedTask.relatedExerciseId && (
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => {
                    const exerciseId = selectedTask.relatedExerciseId
                    if (!exerciseId) return
                    taskDialog.current?.close()
                    onOpenExercise(exerciseId)
                  }}
                >
                  Open related challenge <ArrowRight size={15} />
                </button>
              )}
              <button
                className="primary-button"
                type="button"
                onClick={() => {
                  onToggleTask(selectedTask.id)
                  taskDialog.current?.close()
                }}
              >
                {selectedTaskComplete ? 'Mark incomplete' : 'Mark complete'}
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  )
}
