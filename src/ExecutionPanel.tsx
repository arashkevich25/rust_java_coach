import { useEffect, useRef } from 'react'

export default function ExecutionPanel({
  consoleHeight,
  output,
  running,
  trusted,
  onTrustedChange,
}: {
  consoleHeight: number
  output: string
  running: boolean
  trusted: boolean
  onTrustedChange: (trusted: boolean) => void
}) {
  const log = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = log.current
    if (element) element.scrollTop = element.scrollHeight
  }, [output])

  return (
    <section
      className="execution-panel"
      id="challenge-console"
      style={{ flex: `0 0 ${consoleHeight}dvh`, height: `${consoleHeight}dvh` }}
      aria-label="Execution console"
    >
      <label className="trust-checkbox execution-trust-checkbox">
        <input
          type="checkbox"
          checked={trusted}
          disabled={running}
          onChange={(event) => onTrustedChange(event.currentTarget.checked)}
        />
        <span>I trust this code to run locally with my permissions.</span>
      </label>
      <div
        ref={log}
        className="execution-log"
        role="log"
        aria-live="polite"
        aria-busy={running}
      >
        <pre className="run-stream">{output}</pre>
      </div>
    </section>
  )
}
