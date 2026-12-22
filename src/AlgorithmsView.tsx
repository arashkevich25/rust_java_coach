import { useState } from 'react'
import { ArrowRight, Check, Search } from 'lucide-react'
import { filterAlgorithms } from './algorithms'
import { levels } from './curriculum'
import type { Exercise, Level } from './curriculum'

interface Props {
  track: Exercise[]
  completed: string[]
  onOpen: (exercise: Exercise) => void
}

export default function AlgorithmsView({ track, completed, onOpen }: Props) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState<Level | 'All'>('All')
  const all = filterAlgorithms(track)
  const categories = [...new Set(all.map(({ algorithm }) => algorithm.category))]
  const visible = filterAlgorithms(track, query, category, level)

  return <section aria-label="DSA algorithm catalog">
    <div className="algorithm-toolbar">
      <label className="search-field">
        <Search size={16} />
        <input aria-label="Search DSA algorithms" placeholder="Search algorithms or APIs..." value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <label>Topic
        <select aria-label="DSA topic" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="All">All topics</option>
          {categories.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label>Level
        <select aria-label="DSA mastery level" value={level} onChange={event => setLevel(event.target.value as Level | 'All')}>
          <option value="All">All levels</option>
          {levels.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
    </div>
    <p className="algorithm-results" role="status">{visible.length} algorithms · {visible.reduce((sum, item) => sum + item.exercises.length, 0)} practice tasks · selected language only</p>
    <div className="algorithm-grid">
      {visible.map(({ algorithm, exercises }) => <article className="algorithm-card" key={algorithm.id}>
        <div className="eyebrow orange">{algorithm.category}</div>
        <h3>{algorithm.name}</h3>
        <p>{algorithm.summary}</p>
        <dl className="algorithm-complexity"><div><dt>Time</dt><dd>{algorithm.time}</dd></div><div><dt>Space</dt><dd>{algorithm.space}</dd></div></dl>
        <details className="algorithm-steps"><summary>Algorithm steps</summary><ol>{algorithm.steps.map(step => <li key={step}>{step}</li>)}</ol></details>
        <div className="algorithm-tasks">{exercises.map(exercise => <button key={exercise.id} onClick={() => onOpen(exercise)}>
          <span><small>{exercise.level}</small><strong>{exercise.title}</strong></span>
          {completed.includes(exercise.id) ? <Check size={17} aria-label="Completed" /> : <ArrowRight size={17} />}
        </button>)}</div>
      </article>)}
    </div>
    {visible.length === 0 && <div className="empty-state"><Search size={28} /><h3>No matching algorithms</h3><p>Try a different search, topic, or mastery level.</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All'); setLevel('All') }}>Reset filters</button></div>}
  </section>
}
