import { useState } from 'react'

interface Props {
  title: string
  section: string
  question: string
  explanation: string
  broken: React.ReactNode
  fixed: React.ReactNode
}

export const SandboxWrapper = ({ title, section, question, explanation, broken, fixed }: Props) => {
  const [mode, setMode] = useState<'broken' | 'fixed'>('broken')

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.meta}>
          <span style={styles.section}>{section}</span>
          <h1 style={styles.title}>{title}</h1>
        </div>

        <div style={styles.toggle}>
          <button
            onClick={() => setMode('broken')}
            style={{ ...styles.btn, ...(mode === 'broken' ? styles.btnBroken : styles.btnInactive) }}
          >
            Broken
          </button>
          <button
            onClick={() => setMode('fixed')}
            style={{ ...styles.btn, ...(mode === 'fixed' ? styles.btnFixed : styles.btnInactive) }}
          >
            Fixed
          </button>
        </div>
      </header>

      <div style={styles.question}>
        <span style={styles.questionIcon}>?</span>
        <p>{question}</p>
      </div>

      <div style={styles.stage}>
        <div style={styles.stageLabel}>
          <span style={mode === 'broken' ? styles.labelBroken : styles.labelFixed}>
            {mode === 'broken' ? '⚠ BROKEN' : '✓ FIXED'}
          </span>
        </div>
        <div style={styles.demo}>
          {mode === 'broken' ? broken : fixed}
        </div>
      </div>

      {mode === 'fixed' && (
        <div style={styles.explanation}>
          <span style={styles.explanationIcon}>✓</span>
          <p>{explanation}</p>
        </div>
      )}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 820,
    margin: '0 auto',
    padding: '2rem 1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  meta: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  section: { fontSize: '0.75rem', color: '#6b7280', letterSpacing: '0.05em', textTransform: 'uppercase' },
  title: { fontSize: '1.5rem', fontWeight: 700, color: '#f0f0ff' },
  toggle: { display: 'flex', gap: '0.5rem', flexShrink: 0 },
  btn: { padding: '0.4rem 1rem', fontWeight: 600, fontSize: '0.8rem' },
  btnBroken: { background: '#7f1d1d', color: '#fca5a5' },
  btnFixed: { background: '#14532d', color: '#86efac' },
  btnInactive: { background: '#1e1e2e', color: '#6b7280' },
  question: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'flex-start',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: 8,
    padding: '1rem 1.25rem',
    color: '#a5b4fc',
    fontSize: '0.95rem',
    lineHeight: 1.6,
  },
  questionIcon: { fontSize: '1.1rem', flexShrink: 0, color: '#818cf8' },
  stage: {
    border: '1px solid #2a2a3a',
    borderRadius: 10,
    overflow: 'hidden',
  },
  stageLabel: {
    padding: '0.5rem 1rem',
    background: '#12121a',
    borderBottom: '1px solid #2a2a3a',
  },
  labelBroken: { fontSize: '0.75rem', fontWeight: 700, color: '#f87171', letterSpacing: '0.08em' },
  labelFixed: { fontSize: '0.75rem', fontWeight: 700, color: '#4ade80', letterSpacing: '0.08em' },
  demo: { padding: '1.5rem', background: '#16161f' },
  explanation: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'flex-start',
    background: '#052e16',
    border: '1px solid #14532d',
    borderRadius: 8,
    padding: '1rem 1.25rem',
    color: '#86efac',
    fontSize: '0.9rem',
    lineHeight: 1.6,
  },
  explanationIcon: { flexShrink: 0, fontSize: '1rem' },
}
