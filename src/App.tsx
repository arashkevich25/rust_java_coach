import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Clock3,
  Code2,
  ExternalLink,
  Flame,
  GitBranch,
  Layers,
  Lightbulb,
  Map,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react'
import { exercises, filterExercises, levels } from './curriculum'
import type { Exercise, Language, Level } from './curriculum'
import { emptyProgress, parseProgress, storageKey } from './progress'
import type { Progress } from './progress'
import { getCodeCompletion } from './code-completion'
import type { CodeSuggestion } from './code-completion'
import ExecutionPanel from './ExecutionPanel'
import SyntaxHighlight from './SyntaxHighlight'
import { useCodeRunner } from './use-code-runner'
import { rustRoadmapUrl } from './rust-roadmap'
import { javaRoadmapUrl } from './java-roadmap'
import AlgorithmsView from './AlgorithmsView'
import RoadmapView from './RoadmapView'
import { getAlgorithm } from './algorithms'
import { getPreparationReading } from './preparation'
import { getTaskIdFromPath, getTaskPath } from './task-route'
import './App.css'

type View = 'path' | 'roadmap' | 'algorithms' | 'progress' | 'reference'
const levelDetails = [
  {
    icon: SproutIcon,
    subtitle: 'Build a solid foundation',
    tag: 'The essentials',
  },
  { icon: Layers, subtitle: 'Connect the concepts', tag: 'Find your rhythm' },
  { icon: GitBranch, subtitle: 'Think in patterns', tag: 'Go a level deeper' },
  { icon: Trophy, subtitle: 'Master the details', tag: 'Push your limits' },
]

function SproutIcon({ size = 20 }: { size?: number }) {
  return <TrendingUp size={size} />
}

function App() {
  const [initialTaskRoute] = useState(() => {
    const taskId = getTaskIdFromPath(window.location.pathname)
    return {
      taskId,
      exercise: taskId
        ? exercises.find((candidate) => candidate.id === taskId) ?? null
        : null,
    }
  })
  const [language, setLanguage] = useState<Language>(
    initialTaskRoute.exercise?.language ?? 'Rust',
  )
  const [level, setLevel] = useState<Level>('Beginner')
  const [view, setView] = useState<View>('path')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<Exercise | null>(
    initialTaskRoute.exercise,
  )
  const [routeError, setRouteError] = useState<string | null>(
    initialTaskRoute.taskId && !initialTaskRoute.exercise
      ? initialTaskRoute.taskId
      : null,
  )
  const [storageError, setStorageError] = useState('')
  const [initialState] = useState(() => {
    try {
      return {
        progress: parseProgress(localStorage.getItem(storageKey)),
        error: '',
      }
    } catch (error) {
      console.error('Unable to load saved learning progress:', error)
      return {
        progress: emptyProgress,
        error:
          'Saved progress could not be loaded. You can keep practicing; use "Enable saving" to replace the unreadable data.',
      }
    }
  })
  const [progress, setProgress] = useState<Progress>(initialState.progress)
  const loadError = initialState.error
  const [canSave, setCanSave] = useState(!loadError)

  useEffect(() => {
    if (!canSave) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress))
      setStorageError('')
    } catch (error) {
      console.error('Unable to save learning progress:', error)
      setStorageError(
        'Browser storage is unavailable or full. Your changes are only saved for this session.',
      )
    }
  }, [progress, canSave])

  useEffect(() => {
    function syncTaskFromLocation() {
      const taskId = getTaskIdFromPath(window.location.pathname)
      if (!taskId) {
        setActive(null)
        setRouteError(null)
        return
      }

      const exercise = exercises.find((candidate) => candidate.id === taskId)
      if (!exercise) {
        setActive(null)
        setRouteError(taskId)
        return
      }

      setLanguage(exercise.language)
      setRouteError(null)
      setActive(exercise)
    }

    window.addEventListener('popstate', syncTaskFromLocation)
    return () => window.removeEventListener('popstate', syncTaskFromLocation)
  }, [])

  const track = exercises.filter((exercise) => exercise.language === language)
  const completed = track.filter((exercise) =>
    progress.completed.includes(exercise.id),
  )
  const percent = Math.round((completed.length / track.length) * 100)
  const practicedApis = new Set(completed.flatMap((exercise) => exercise.apis))
    .size
  const visible = filterExercises(language, level, query)
  const next = track.find(
    (exercise) => !progress.completed.includes(exercise.id),
  )

  function navigate(nextView: View) {
    setView(nextView)
    setQuery('')
  }

  function openTask(exercise: Exercise) {
    setLanguage(exercise.language)
    setRouteError(null)
    setActive(exercise)

    const path = getTaskPath(exercise.id)
    if (window.location.pathname !== path) {
      const state =
        window.history.state && typeof window.history.state === 'object'
          ? window.history.state
          : {}
      window.history.pushState(
        { ...state, syntaxTaskRoute: exercise.id },
        '',
        path,
      )
    }
  }

  function closeTask() {
    if (
      active &&
      window.history.state?.syntaxTaskRoute === active.id
    ) {
      window.history.back()
      return
    }

    setActive(null)
    setRouteError(null)
    if (getTaskIdFromPath(window.location.pathname)) {
      window.history.replaceState(null, '', '/')
    }
  }

  function returnToLearningPath() {
    setRouteError(null)
    setView('path')
    window.history.replaceState(null, '', '/')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a
          className="brand"
          href="#learning-path"
          onClick={() => navigate('path')}
          aria-label="Syntax home"
        >
          <span className="brand-mark">
            <Braces size={25} strokeWidth={2.5} />
          </span>
          <span>
            syntax<span className="brand-dot">.</span>
            <small>LESS SCROLL. MORE SKILL.</small>
          </span>
        </a>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <nav aria-label="Main navigation">
          <NavItem
            active={view === 'path'}
            icon={<Map size={19} />}
            onClick={() => navigate('path')}
          >
            Learning path <span className="nav-count">{exercises.length}</span>
          </NavItem>
          <NavItem
            active={view === 'roadmap'}
            icon={<CheckCheck size={19} />}
            onClick={() => navigate('roadmap')}
          >
            My roadmap
          </NavItem>
          <NavItem
            active={view === 'algorithms'}
            icon={<GitBranch size={19} />}
            onClick={() => navigate('algorithms')}
          >
            DSA algorithms
          </NavItem>
          <NavItem
            active={view === 'progress'}
            icon={<TrendingUp size={19} />}
            onClick={() => navigate('progress')}
          >
            My progress
          </NavItem>
          <NavItem
            active={view === 'reference'}
            icon={<BookOpen size={19} />}
            onClick={() => navigate('reference')}
          >
            API reference <span className="tiny-orange">↗</span>
          </NavItem>
        </nav>
        <div className="sidebar-track">
          <div className="eyebrow">CURRENT TRACK</div>
          <div className="track-line">
            <span className={`language-symbol ${language.toLowerCase()}`}>
              {language === 'Rust' ? 'R' : 'J'}
            </span>
            <strong>{language}</strong>
            <span>{percent}%</span>
          </div>
          <div className="progress-bar">
            <span style={{ width: `${percent}%` }} />
          </div>
          <p>
            {completed.length} of {track.length} challenges completed
          </p>
        </div>
        <div className="sidebar-bottom">
          <div className="tip-card">
            <div>
              <Lightbulb size={18} />
              <span>A LITTLE, EVERY DAY</span>
            </div>
            <p>
              Fluency comes from practice.
              <br />
              Not another tutorial.
            </p>
            <span>Make your next 15 minutes count.</span>
          </div>
          <div className="local-note">
            <ShieldCheck size={15} /> Your progress stays on this device
          </div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <ChevronRight size={14} />
            <span>
              {view === 'path'
                ? 'Learning path'
                : view === 'roadmap'
                  ? 'My roadmap'
                  : view === 'algorithms'
                    ? 'DSA algorithms'
                    : view === 'progress'
                      ? 'My progress'
                      : 'API reference'}
            </span>
          </div>
          <div className="topbar-right">
            <span className="save-status">
              <span
                className={storageError || !canSave ? 'status-warning' : ''}
              />
              {storageError || !canSave
                ? 'Session only'
                : 'Saved on this device'}
            </span>
            <div className="avatar" aria-label="Local learner profile">
              you
            </div>
          </div>
        </header>

        <main id="learning-path">
          {routeError && (
            <div className="storage-alert" role="alert">
              No task was found with ID "{routeError}".
              <button type="button" onClick={returnToLearningPath}>
                Return to learning path
              </button>
            </div>
          )}
          {(storageError || (!canSave && loadError)) && (
            <div className="storage-alert" role="alert">
              {storageError || loadError}
              {!canSave && (
                <button onClick={() => setCanSave(true)}>Enable saving</button>
              )}
            </div>
          )}
          <section className="page-heading">
            <div>
              <div className="eyebrow orange">
                <span className="little-line" /> THE DEVELOPER'S PRACTICE SPACE
              </div>
              <h1>
                {view === 'path' ? (
                  <>
                    Build fluency.
                    <br />
                    One challenge at a time<span className="orange">.</span>
                  </>
                ) : view === 'algorithms' ? (
                  <>
                    Think in algorithms.
                    <br />
                    Build in {language}<span className="orange">.</span>
                  </>
                ) : view === 'progress' ? (
                  <>
                    Small steps.
                    <br />
                    Real progress<span className="orange">.</span>
                  </>
                ) : view === 'roadmap' ? (
                  <>
                    A path of your own.
                    <br />
                    One milestone at a time<span className="orange">.</span>
                  </>
                ) : (
                  <>
                    Know your tools.
                    <br />
                    Write better code<span className="orange">.</span>
                  </>
                )}
              </h1>
              {view === 'roadmap' ? (
                <p>
                  Turn roadmap topics into practical tasks.
                  <br />
                  Finish each stage to unlock what comes next.
                </p>
              ) : (
                <p>
                  Less memorizing syntax. More making it second nature.
                  <br />
                  Master language APIs through hands-on DSA challenges.
                </p>
              )}
            </div>
            <div className="hero-art" aria-hidden="true">
              <span className="art-grid" />
              <div className="floating-label">
                <span /> learn. apply. repeat.
              </div>
              <div className="art-code">
                <div className="code-dots">
                  <i />
                  <i />
                  <i />
                  <span>practice.{language === 'Rust' ? 'rs' : 'java'}</span>
                </div>
                <div>
                  <span className="code-muted">01</span>{' '}
                  <span className="code-purple">
                    {language === 'Rust' ? 'fn' : 'void'}
                  </span>{' '}
                  <span className="code-yellow">grow</span>() {'{'}
                </div>
                <div>
                  <span className="code-muted">02</span> {'  '}learn();
                </div>
                <div>
                  <span className="code-muted">03</span> {'  '}practice();
                </div>
                <div>
                  <span className="code-muted">04</span> {'  '}
                  <span className="code-orange">repeat</span>();
                </div>
                <div>
                  <span className="code-muted">05</span> {'}'}
                </div>
              </div>
              <div className="art-braces">{'{ }'}</div>
              <div className="art-badge">
                <Check size={15} /> Built by doing.
              </div>
              <span className="art-spark">+</span>
            </div>
          </section>

          <section
            className="stats-row"
            aria-label={`${language} progress overview`}
          >
            <Stat
              icon={<CircleCheck size={20} />}
              label="Challenges completed"
              value={`${completed.length}`}
              suffix={`/ ${track.length}`}
              detail="Every rep makes a difference"
            />
            <Stat
              icon={<Braces size={21} />}
              label="API concepts practiced"
              value={`${practicedApis}`}
              detail="Real tools. Real understanding."
            />
            <Stat
              icon={<Target size={20} />}
              label="Track completion"
              value={`${percent}`}
              suffix="%"
              detail={
                percent === 100
                  ? 'Track complete. Nicely done!'
                  : 'Your next level is within reach'
              }
              progress={percent}
            />
          </section>

          <section className="learning-section">
            <div className="section-title-row">
              <div>
                <h2>
                  {view === 'path'
                    ? 'Your learning path'
                    : view === 'algorithms'
                      ? 'DSA algorithms'
                      : view === 'progress'
                        ? 'Your practice, at a glance'
                        : view === 'roadmap'
                          ? 'Your roadmap stages'
                          : 'The APIs behind the algorithms'}
                </h2>
                <p>
                  {view === 'path'
                    ? 'Pick a language. Find your level. Start building.'
                    : view === 'algorithms'
                      ? 'Learn the algorithm, understand its complexity, then implement it.'
                      : view === 'progress'
                        ? 'Completed challenges are self-reviewed, not compiler-verified.'
                        : view === 'roadmap'
                          ? 'Complete each stage’s tasks to unlock the next stage.'
                          : 'Explore the standard library, one useful method at a time.'}
                </p>
              </div>
              <label className="language-select">
                <span className={`language-symbol ${language.toLowerCase()}`}>
                  {language === 'Rust' ? 'R' : 'J'}
                </span>
                <select
                  aria-label="Programming language"
                  value={language}
                  onChange={(event) => {
                    setLanguage(event.target.value as Language)
                    setQuery('')
                  }}
                >
                  <option>Rust</option>
                  <option>Java</option>
                </select>
                <ChevronDown size={16} />
              </label>
            </div>

            {view !== 'algorithms' && view !== 'roadmap' && (
              <div className="roadmap-note">
                <div>
                  <strong>{language} roadmap practice</strong>
                  <p>{track.length} original DSA challenges mapped to roadmap topics. Levels are curated for this app, not official roadmap stages.</p>
                </div>
                <a href={language === 'Rust' ? rustRoadmapUrl : javaRoadmapUrl} target="_blank" rel="noreferrer">View roadmap <ExternalLink size={14} /></a>
              </div>
            )}

            {view === 'path' && (
              <>
                <div className="dsa-entry">
                  <div><strong>Practise the algorithms, not just the syntax.</strong><p>Browse searching, sorting, graphs, dynamic programming, and more.</p></div>
                  <button className="secondary-button" onClick={() => navigate('algorithms')}>Browse DSA algorithms <ArrowRight size={15} /></button>
                </div>
                <div className="level-grid" aria-label="Mastery level">
                  {levels.map((item, index) => {
                    const Icon = levelDetails[index].icon
                    const levelTotal = track.filter(
                      (exercise) => exercise.level === item,
                    ).length
                    const count = track.filter(
                      (exercise) =>
                        exercise.level === item &&
                        progress.completed.includes(exercise.id),
                    ).length
                    return (
                      <button
                        key={item}
                        className={`level-card ${level === item ? 'selected' : ''}`}
                        onClick={() => setLevel(item)}
                        aria-pressed={level === item}
                      >
                        <div className="level-top">
                          <Icon size={20} />
                          <span>0{index + 1}</span>
                        </div>
                        <strong>{item}</strong>
                        <span className="level-subtitle">
                          {levelDetails[index].subtitle}
                        </span>
                        <div className="level-footer">
                          <span>{count} / {levelTotal} completed</span>
                          {level === item ? (
                            <span className="selected-dot" />
                          ) : (
                            <ChevronRight size={14} />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
                <div className="challenge-toolbar">
                  <div>
                    <h3>
                      {level} challenges <span>{visible.length}</span>
                    </h3>
                    <span>
                      {levelDetails[levels.indexOf(level)].tag}{' '}
                      <span className="toolbar-dot">·</span> Built around{' '}
                      {language}'s standard library
                    </span>
                  </div>
                  <label className="search-field">
                    <Search size={16} />
                    <input
                      aria-label="Search challenges or APIs"
                      placeholder="Search skills or APIs..."
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                    />
                    {query && (
                      <button
                        aria-label="Clear search"
                        onClick={() => setQuery('')}
                      >
                        <X size={14} />
                      </button>
                    )}
                  </label>
                </div>
                <div className="challenge-grid">
                  {visible.map((exercise, index) => (
                    <ChallengeCard
                      key={exercise.id}
                      exercise={exercise}
                      index={index}
                      completed={progress.completed.includes(exercise.id)}
                      hasDraft={Boolean(progress.drafts[exercise.id])}
                      onOpen={() => openTask(exercise)}
                    />
                  ))}
                </div>
                {visible.length === 0 && (
                  <div className="empty-state">
                    <Search size={28} />
                    <h3>No matching challenges</h3>
                    <p>Try a different API name or choose another level.</p>
                    <button
                      className="text-button"
                      onClick={() => setQuery('')}
                    >
                      Clear search
                    </button>
                  </div>
                )}
                <div className="continue-banner">
                  <div className="continue-icon">
                    <Flame size={23} />
                  </div>
                  <div>
                    <strong>
                      {next
                        ? 'A little practice goes a long way.'
                        : 'You made it through the whole track.'}
                    </strong>
                    <p>
                      {next
                        ? `Up next: ${next.title.toLowerCase()}.`
                        : 'Revisit a challenge, or switch languages for a fresh perspective.'}
                    </p>
                  </div>
                  <button
                    className="primary-button"
                    onClick={() => {
                      if (next) openTask(next)
                      else setLanguage(language === 'Rust' ? 'Java' : 'Rust')
                    }}
                  >
                    {next ? 'Continue learning' : 'Try another language'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}

            {view === 'algorithms' && (
              <AlgorithmsView key={language} track={track} completed={progress.completed} onOpen={setActive} />
            )}

            {view === 'roadmap' && (
              <RoadmapView
                language={language}
                completed={progress.roadmapCompleted}
                onToggleTask={(taskId) =>
                  setProgress((previous) => ({
                    ...previous,
                    roadmapCompleted: previous.roadmapCompleted.includes(taskId)
                      ? previous.roadmapCompleted.filter((id) => id !== taskId)
                      : [...previous.roadmapCompleted, taskId],
                  }))
                }
                onOpenExercise={(exerciseId) => {
                  const exercise = exercises.find(
                    (candidate) => candidate.id === exerciseId,
                  )
                  if (!exercise) {
                    console.error(
                      `Roadmap task references an unknown exercise: ${exerciseId}`,
                    )
                    return
                  }
                  openTask(exercise)
                }}
              />
            )}

            {view === 'progress' && (
              <div className="progress-list">
                {levels.map((item, index) => (
                  <section className="progress-level" key={item}>
                    <h3>
                      <span>0{index + 1}</span> {item}
                    </h3>
                    {track
                      .filter((exercise) => exercise.level === item)
                      .map((exercise) => (
                        <button
                          key={exercise.id}
                          onClick={() => openTask(exercise)}
                        >
                          <span
                            className={
                              progress.completed.includes(exercise.id)
                                ? 'completed-icon'
                                : 'pending-icon'
                            }
                          >
                            {progress.completed.includes(exercise.id) ? (
                              <CheckCheck size={19} />
                            ) : (
                              <Code2 size={19} />
                            )}
                          </span>
                          <span>
                            <strong>{exercise.title}</strong>
                            <small>{exercise.category}</small>
                          </span>
                          <span className="progress-state">
                            {progress.completed.includes(exercise.id)
                              ? 'Completed'
                              : progress.drafts[exercise.id]
                                ? 'In progress'
                                : 'Not started'}
                          </span>
                          <ChevronRight size={17} />
                        </button>
                      ))}
                  </section>
                ))}
              </div>
            )}

            {view === 'reference' && (
              <div className="reference-grid">
                {track.map((exercise) => (
                  <article className="reference-card" key={exercise.id}>
                    <div className="eyebrow orange">
                      {exercise.level} / {exercise.category}
                    </div>
                    <h3>{exercise.apis[0]}</h3>
                    <div className="api-tags">
                      {exercise.apis.map((api) => (
                        <code key={api}>{api}</code>
                      ))}
                    </div>
                    <p>{exercise.explanation}</p>
                    <div>
                      <a href={exercise.docs} target="_blank" rel="noreferrer">
                        Official documentation <ExternalLink size={14} />
                      </a>
                      <button
                        className="text-button"
                        onClick={() => openTask(exercise)}
                      >
                        Practice it <ArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
          <footer className="footer">
            <span>
              <Braces size={15} /> Understand the API. Own the algorithm.
            </span>
            <span>
              Made for curious developers <span className="orange">✳</span>
            </span>
          </footer>
        </main>
      </div>
      {active && (
        <Practice
          key={active.id}
          exercise={active}
          draft={progress.drafts[active.id]}
          completed={progress.completed.includes(active.id)}
          onClose={closeTask}
          onDraft={(code) =>
            setProgress((previous) => ({
              ...previous,
              drafts: { ...previous.drafts, [active.id]: code },
            }))
          }
          onComplete={() =>
            setProgress((previous) => ({
              ...previous,
              completed: [...new Set([...previous.completed, active.id])],
            }))
          }
        />
      )}
    </div>
  )
}

function NavItem({
  active,
  icon,
  children,
  onClick,
}: {
  active: boolean
  icon: ReactNode
  children: ReactNode
  onClick: () => void
}) {
  return (
    <button
      className={`nav-item ${active ? 'active' : ''}`}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
    >
      {icon}
      {children}
    </button>
  )
}

function Stat({
  icon,
  label,
  value,
  suffix,
  detail,
  progress,
}: {
  icon: ReactNode
  label: string
  value: string
  suffix?: string
  detail: string
  progress?: number
}) {
  return (
    <div className="stat">
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <span>{label}</span>
        <div className="stat-value">
          {value}
          <small>{suffix}</small>
        </div>
        <p>{detail}</p>
      </div>
      {progress !== undefined && (
        <svg className="progress-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="18" />
          <circle
            cx="22"
            cy="22"
            r="18"
            strokeDasharray={`${progress * 1.131} 113.1`}
          />
        </svg>
      )}
    </div>
  )
}

function ChallengeCard({
  exercise,
  index,
  completed,
  hasDraft,
  onOpen,
}: {
  exercise: Exercise
  index: number
  completed: boolean
  hasDraft: boolean
  onOpen: () => void
}) {
  const algorithm = getAlgorithm(exercise.id)
  return (
    <article className={`challenge-card ${completed ? 'is-completed' : ''}`}>
      <div className="card-top">
        <span className={`challenge-icon icon-${index % 2}`}>
          {index % 2 === 0 ? <Braces size={23} /> : <Layers size={23} />}
        </span>
        <span className="category">{exercise.category}</span>
        <span className="challenge-number">
          {completed ? <CircleCheck size={18} /> : '0' + (index + 1)}
        </span>
      </div>
      <h3>{exercise.title}</h3>
      <p>{exercise.description}</p>
      {algorithm && <div className="card-algorithm">Algorithm / {algorithm.name}</div>}
      {exercise.roadmapTopics && <div className="card-roadmap-topic">Roadmap / {exercise.roadmapTopics[0]}</div>}
      <div className="api-tags">
        {exercise.apis.map((api) => (
          <code key={api}>{api}</code>
        ))}
      </div>
      <div className="card-bottom">
        <span>
          <Clock3 size={14} /> {exercise.minutes} min{' '}
          <span className="toolbar-dot">·</span>
          <span className="dsa-tag">DSA practice</span>
        </span>
        <button onClick={onOpen}>
          {completed
            ? 'Practice again'
            : hasDraft
              ? 'Resume challenge'
              : 'Start challenge'}
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  )
}

function Practice({
  exercise,
  draft,
  completed,
  onClose,
  onDraft,
  onComplete,
}: {
  exercise: Exercise
  draft?: string
  completed: boolean
  onClose: () => void
  onDraft: (code: string) => void
  onComplete: () => void
}) {
  const algorithm = getAlgorithm(exercise.id)
  const dialog = useRef<HTMLDialogElement>(null)
  const practiceContent = useRef<HTMLDivElement>(null)
  const highlightedCode = useRef<HTMLPreElement>(null)
  const editor = useRef<HTMLTextAreaElement>(null)
  const [code, setCode] = useState(draft ?? exercise.starter)
  const runner = useCodeRunner(exercise, code)
  const [cursorPosition, setCursorPosition] = useState(
    (draft ?? exercise.starter).length,
  )
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(0)
  const [suggestionsDismissed, setSuggestionsDismissed] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [workspaceTab, setWorkspaceTab] = useState<'code' | 'checkpoint' | 'done'>('code')
  const [answer, setAnswer] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [reviewed, setReviewed] = useState(false)
  const [taskPaneWidth, setTaskPaneWidth] = useState(20)
  const [taskPaneHeight, setTaskPaneHeight] = useState(40)
  const [consoleHeight, setConsoleHeight] = useState(20)
  const [stackedLayout, setStackedLayout] = useState(false)
  const [activeResize, setActiveResize] = useState<'task' | 'console' | null>(null)
  const correct = checked && answer === exercise.answer
  const edited =
    code.trim() !== exercise.starter.trim() && code.trim().length > 0
  const completion = getCodeCompletion(
    exercise.language,
    exercise.apis,
    code,
    cursorPosition,
  )
  const suggestions = suggestionsDismissed ? [] : completion.suggestions

  useEffect(() => {
    setActiveSuggestionIndex(0)
  }, [completion.prefix, completion.start])

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 700px)')
    const updateLayout = () => setStackedLayout(media.matches)
    updateLayout()
    media.addEventListener('change', updateLayout)
    return () => media.removeEventListener('change', updateLayout)
  }, [])

  useEffect(() => {
    const element = practiceContent.current
    element?.style.setProperty('--task-pane-width', `${taskPaneWidth}%`)
    element?.style.setProperty('--task-pane-height', `${taskPaneHeight}%`)
  }, [taskPaneWidth, taskPaneHeight])

  function resizePanels(target: 'task' | 'console', clientX: number, clientY: number) {
    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value))
    if (target === 'task') {
      const bounds = practiceContent.current?.getBoundingClientRect()
      if (!bounds) return
      if (stackedLayout) {
        setTaskPaneHeight(clamp((clientY - bounds.top) / bounds.height * 100, 22, 70))
      } else {
        setTaskPaneWidth(clamp((clientX - bounds.left) / bounds.width * 100, 12, 45))
      }
      return
    }
    const bounds = dialog.current?.getBoundingClientRect()
    if (!bounds) return
    setConsoleHeight(clamp((bounds.bottom - clientY) / bounds.height * 100, 15, 45))
  }

  function updateCode(value: string) {
    setCode(value)
    setReviewed(false)
    setActiveSuggestionIndex(0)
    setSuggestionsDismissed(false)
    onDraft(value)
  }

  function acceptSuggestion(suggestion: CodeSuggestion) {
    const nextCode =
      code.slice(0, completion.start) +
      suggestion.insertText +
      code.slice(completion.end)
    const nextCursor = completion.start + suggestion.insertText.length
    updateCode(nextCode)
    setCursorPosition(nextCursor)
    requestAnimationFrame(() => {
      setCursorPosition(nextCursor)
      editor.current?.focus()
      editor.current?.setSelectionRange(nextCursor, nextCursor)
    })
  }

  return (
    <dialog
      ref={dialog}
      className="practice-dialog"
      aria-labelledby="challenge-title"
      onCancel={(event) => event.preventDefault()}
    >
      <div className="practice-header">
        <div>
          <span
            className={`language-symbol ${exercise.language.toLowerCase()}`}
          >
            {exercise.language === 'Rust' ? 'R' : 'J'}
          </span>
          <span>
            {exercise.language} <ChevronRight size={14} /> {exercise.level}
          </span>
        </div>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Close challenge"
        >
          <X size={21} />
        </button>
      </div>
      <div className="practice-content" ref={practiceContent}>
        <aside className="practice-task-panel" id="practice-task-panel">
          <div className="eyebrow orange">
            {exercise.category} <span>·</span> {exercise.minutes} MIN PRACTICE
          </div>
          <h2 id="challenge-title">{exercise.title}</h2>
          <section className="preparation-reading" aria-labelledby="preparation-title">
            <h3 id="preparation-title"><BookOpen size={17} aria-hidden="true" /> Read before you start</h3>
            <p>Review the task reference and these language concepts before writing your implementation. Links open in a new tab.</p>
            <ul>
              {getPreparationReading(exercise).map(resource => (
                <li key={resource.url}>
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    {resource.title} <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <p className="practice-prompt">{exercise.prompt}</p>
          {algorithm && (
            <section className="algorithm-lesson" aria-label="Algorithm guide">
              <h3>Algorithm: {algorithm.name}</h3>
              <p>{algorithm.summary}</p>
              <dl className="algorithm-complexity"><div><dt>Time</dt><dd>{algorithm.time}</dd></div><div><dt>Space</dt><dd>{algorithm.space}</dd></div></dl>
              <ol>{algorithm.steps.map(step => <li key={step}>{step}</li>)}</ol>
            </section>
          )}
          {exercise.roadmapTopics && (
            <div className="roadmap-topic-list" aria-label={`${exercise.language} roadmap topics`}>
              <strong>Roadmap topics</strong>
              {exercise.roadmapTopics.map(topic => <span key={topic}>{topic}</span>)}
            </div>
          )}
          <div className="example-block">
            <span>EXAMPLE</span>
            <pre>{exercise.example}</pre>
          </div>
          <div className="api-tags">
            {exercise.apis.map((api) => (
              <code key={api}>{api}</code>
            ))}
          </div>
        </aside>
        <div
          className={`practice-splitter practice-splitter-task ${stackedLayout ? 'is-stacked' : ''}`}
          role="separator"
          tabIndex={0}
          aria-label="Resize task and workspace panels"
          aria-orientation={stackedLayout ? 'horizontal' : 'vertical'}
          aria-controls="practice-task-panel challenge-workspace"
          aria-valuemin={stackedLayout ? 22 : 12}
          aria-valuemax={stackedLayout ? 70 : 45}
          aria-valuenow={Math.round(stackedLayout ? taskPaneHeight : taskPaneWidth)}
          onPointerDown={(event) => {
            event.preventDefault()
            event.currentTarget.setPointerCapture(event.pointerId)
            setActiveResize('task')
            resizePanels('task', event.clientX, event.clientY)
          }}
          onPointerMove={(event) => {
            if (activeResize === 'task') {
              resizePanels('task', event.clientX, event.clientY)
            }
          }}
          onPointerUp={() => setActiveResize(null)}
          onPointerCancel={() => setActiveResize(null)}
          onKeyDown={(event) => {
            const decrease = stackedLayout ? event.key === 'ArrowUp' : event.key === 'ArrowLeft'
            const increase = stackedLayout ? event.key === 'ArrowDown' : event.key === 'ArrowRight'
            if (!decrease && !increase) return
            event.preventDefault()
            const delta = increase ? 2 : -2
            if (stackedLayout) {
              setTaskPaneHeight(current => Math.min(70, Math.max(22, current + delta)))
            } else {
              setTaskPaneWidth(current => Math.min(45, Math.max(12, current + delta)))
            }
          }}
        />
        <section className="practice-workspace" id="challenge-workspace" aria-label="Challenge workspace">
          <div className="workspace-tabs" role="tablist" aria-label="Challenge steps">
            {(['code', 'checkpoint', 'done'] as const).map((tab, index) => {
              const label = tab === 'code' ? 'Code' : tab === 'checkpoint' ? 'API checkpoint' : 'Done'
              return (
                <button
                  className={`workspace-tab ${workspaceTab === tab ? 'is-active' : ''}`}
                  id={`workspace-tab-${tab}`}
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={workspaceTab === tab}
                  aria-controls={`workspace-panel-${tab}`}
                  tabIndex={workspaceTab === tab ? 0 : -1}
                  onClick={() => setWorkspaceTab(tab)}
                  onKeyDown={(event) => {
                    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
                    if (!delta) return
                    event.preventDefault()
                    const tabs = ['code', 'checkpoint', 'done'] as const
                    const next = tabs[(index + delta + tabs.length) % tabs.length]
                    setWorkspaceTab(next)
                    requestAnimationFrame(() => document.getElementById(`workspace-tab-${next}`)?.focus())
                  }}
                >
                  <span>{index + 1}</span> {label}
                </button>
              )
            })}
          </div>
          <section
            className="workspace-tab-panel workspace-code-panel"
            id="workspace-panel-code"
            role="tabpanel"
            aria-labelledby="workspace-tab-code"
            hidden={workspaceTab !== 'code'}
          >
            <div className="editor-heading">
              <h3><Terminal size={17} /> Your implementation</h3>
              <span>
                {exercise.language === 'Rust' ? 'Rust 2021+' : 'Java 17+'}
              </span>
              {runner.running ? (
                <button
                  className="secondary-button"
                  type="button"
                  onClick={runner.cancel}
                >
                  Cancel
                </button>
              ) : (
                <button
                  className="primary-button"
                  type="button"
                  disabled={!runner.trusted || !code.trim()}
                  onClick={() => void runner.run()}
                >
                  Run
                </button>
              )}
              <button
                className="text-button"
                type="button"
                disabled={runner.running || !runner.output}
                onClick={runner.clearLog}
              >
                Clear console
              </button>
            </div>
            <p className="execution-note" id="editor-help">
              Implement the function using the starter signature. Type two characters,
              or `.` after a known value, for suggestions. Tab or Enter accepts one;
              otherwise Tab indents.
            </p>
            <p className="runner-warning editor-runner-warning">
              Runs with your user permissions and can access local files and the network.
              Only run code you trust.
            </p>
            <div className="code-editor-shell">
            <SyntaxHighlight
              ref={highlightedCode}
              code={code}
              language={exercise.language}
            />
            <textarea
              ref={editor}
              className="code-editor"
              aria-label="Your implementation"
              aria-describedby="editor-help"
              aria-autocomplete="list"
              aria-expanded={suggestions.length > 0}
              aria-controls={suggestions.length > 0 ? 'code-suggestions' : undefined}
              aria-activedescendant={
                suggestions.length > 0
                  ? `code-suggestion-${activeSuggestionIndex}`
                  : undefined
              }
              spellCheck={false}
              value={code}
              onChange={(event) => {
                updateCode(event.currentTarget.value)
                setCursorPosition(event.currentTarget.selectionStart)
              }}
              onClick={(event) => {
                setCursorPosition(event.currentTarget.selectionStart)
                setActiveSuggestionIndex(0)
                setSuggestionsDismissed(false)
              }}
              onKeyUp={(event) => {
                setCursorPosition(event.currentTarget.selectionStart)
                if (event.key !== 'Escape') setSuggestionsDismissed(false)
              }}
              onScroll={(event) => {
                const highlight = highlightedCode.current
                if (!highlight) return
                highlight.scrollTop = event.currentTarget.scrollTop
                highlight.scrollLeft = event.currentTarget.scrollLeft
              }}
              onKeyDown={(event) => {
                if (suggestions.length > 0 && event.key === 'ArrowDown') {
                  event.preventDefault()
                  setActiveSuggestionIndex(
                    (current) => (current + 1) % suggestions.length,
                  )
                  return
                }
                if (suggestions.length > 0 && event.key === 'ArrowUp') {
                  event.preventDefault()
                  setActiveSuggestionIndex(
                    (current) =>
                      (current - 1 + suggestions.length) % suggestions.length,
                  )
                  return
                }
                if (suggestions.length > 0 && event.key === 'Escape') {
                  event.preventDefault()
                  setSuggestionsDismissed(true)
                  return
                }
                if (
                  suggestions.length > 0 &&
                  (event.key === 'Tab' || event.key === 'Enter') &&
                  !event.shiftKey &&
                  !event.ctrlKey &&
                  !event.metaKey
                ) {
                  event.preventDefault()
                  const suggestion =
                    suggestions[activeSuggestionIndex] ?? suggestions[0]
                  if (suggestion) acceptSuggestion(suggestion)
                  return
                }
                if (
                  event.key === 'Tab' &&
                  !event.shiftKey &&
                  !event.ctrlKey &&
                  !event.metaKey
                ) {
                  event.preventDefault()
                  const target = event.currentTarget
                  const start = target.selectionStart
                  const end = target.selectionEnd
                  updateCode(`${code.slice(0, start)}    ${code.slice(end)}`)
                  setCursorPosition(start + 4)
                  requestAnimationFrame(() => {
                    target.selectionStart = target.selectionEnd = start + 4
                  })
                }
              }}
            />
            {suggestions.length > 0 && (
              <div
                className="code-suggestions"
                id="code-suggestions"
                role="listbox"
                aria-label="Code suggestions"
              >
                <span className="code-suggestions-help">
                  Use ↑/↓ to select · Tab or Enter to accept · Esc to dismiss
                </span>
                {suggestions.map((suggestion, index) => (
                  <button
                    className={`code-suggestion ${index === activeSuggestionIndex ? 'is-active' : ''}`}
                    id={`code-suggestion-${index}`}
                    key={`${suggestion.label}-${index}`}
                    type="button"
                    tabIndex={-1}
                    role="option"
                    aria-selected={index === activeSuggestionIndex}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setActiveSuggestionIndex(index)}
                    onClick={() => acceptSuggestion(suggestion)}
                  >
                    <code>{suggestion.label}</code>
                    <span>{suggestion.detail}</span>
                  </button>
                ))}
              </div>
            )}
            </div>
            <div className="editor-actions">
              <button
                className="text-button"
                onClick={() => setShowHint(!showHint)}
              >
                <Lightbulb size={15} />
                {showHint ? 'Hide hint' : 'Need a hint?'}
              </button>
              <button
                className="text-button"
                onClick={() => setShowSolution(!showSolution)}
              >
                <BookOpen size={15} />
                {showSolution ? 'Hide reference' : 'View reference solution'}
                <ChevronDown size={14} />
              </button>
            </div>
            {showHint && <div className="hint-box">{exercise.hint}</div>}
            {showSolution && (
              <section className="solution-block">
                <h3>One idiomatic approach</h3>
                <pre>
                  <code>{exercise.solution}</code>
                </pre>
                <p>{exercise.explanation}</p>
                <a href={exercise.docs} target="_blank" rel="noreferrer">
                  Read the official API docs <ExternalLink size={14} />
                </a>
              </section>
            )}
          </section>
          <section
            className="workspace-tab-panel"
            id="workspace-panel-checkpoint"
            role="tabpanel"
            aria-labelledby="workspace-tab-checkpoint"
            hidden={workspaceTab !== 'checkpoint'}
          >
            <section className="checkpoint">
            <div className="checkpoint-title">
              <span>
                <Sparkles size={17} /> API checkpoint
              </span>
              <span>CHECK YOUR UNDERSTANDING</span>
            </div>
            <h3>{exercise.question}</h3>
            <div className="answer-options">
              {exercise.options.map((option, index) => (
                <label
                  key={option}
                  className={`${answer === index ? 'chosen' : ''} ${checked && answer === index ? (correct ? 'answer-correct' : 'answer-wrong') : ''}`}
                >
                  <input
                    type="radio"
                    name={`answer-${exercise.id}`}
                    value={index}
                    checked={answer === index}
                    onChange={() => {
                      setAnswer(index)
                      setChecked(false)
                    }}
                  />
                  <span>{option}</span>
                  {checked && answer === index && correct && <Check size={16} />}
                </label>
              ))}
            </div>
            <button
              className="secondary-button"
              disabled={answer === null}
              onClick={() => setChecked(true)}
            >
              Check answer
            </button>
            {checked && (
              <p
                className={`answer-feedback ${correct ? 'correct' : 'incorrect'}`}
                role="status"
              >
                {correct ? 'Exactly right. ' : 'Not quite. '}
                {correct ? exercise.explanation : exercise.hint}
              </p>
            )}
          </section>
          </section>
          <section
            className="workspace-tab-panel"
            id="workspace-panel-done"
            role="tabpanel"
            aria-labelledby="workspace-tab-done"
            hidden={workspaceTab !== 'done'}
          >
            <h3>Finish this challenge</h3>
            <p className="completion-instructions">
              Make a change, pass the API checkpoint, and review your edge cases before marking this challenge complete.
            </p>
            <label className="review-checkbox">
              <input
                type="checkbox"
                checked={reviewed}
                onChange={(event) => setReviewed(event.target.checked)}
              />
              I compared my implementation with the reference and reviewed the edge
              cases.
            </label>
            <div className="completion-row">
              <div>
                {completed ? (
                  <span className="completed-label">
                    <CircleCheck size={17} /> Challenge completed
                  </span>
                ) : (
                  <span>
                    To finish: edit your code, pass the checkpoint, and review.
                  </span>
                )}
                <small>
                  Completion is self-assessed. Local checks cover examples and edge cases, not every possible input.
                </small>
              </div>
              <button
                className="primary-button"
                disabled={completed || !edited || !correct || !reviewed}
                onClick={onComplete}
              >
                {completed ? 'Completed' : 'Mark complete'}
                {completed ? <Check size={16} /> : <ArrowRight size={16} />}
              </button>
            </div>
          </section>
        </section>
      </div>
      <div
        className="practice-splitter practice-splitter-console"
        role="separator"
        tabIndex={0}
        aria-label="Resize execution console"
        aria-orientation="horizontal"
        aria-controls="challenge-console"
        aria-valuemin={15}
        aria-valuemax={45}
        aria-valuenow={Math.round(consoleHeight)}
        onPointerDown={(event) => {
          event.preventDefault()
          event.currentTarget.setPointerCapture(event.pointerId)
          setActiveResize('console')
          resizePanels('console', event.clientX, event.clientY)
        }}
        onPointerMove={(event) => {
          if (activeResize === 'console') {
            resizePanels('console', event.clientX, event.clientY)
          }
        }}
        onPointerUp={() => setActiveResize(null)}
        onPointerCancel={() => setActiveResize(null)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
          event.preventDefault()
          const delta = event.key === 'ArrowUp' ? 2 : -2
          setConsoleHeight(current => Math.min(45, Math.max(15, current + delta)))
        }}
      />
      <ExecutionPanel
        consoleHeight={consoleHeight}
        output={runner.output}
        running={runner.running}
        trusted={runner.trusted}
        onTrustedChange={runner.setTrusted}
      />
    </dialog>
  )
}

export default App
