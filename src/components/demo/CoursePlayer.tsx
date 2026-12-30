import './CoursePlayer.css'
import { DEMO_LESSON, DEMO_STEPS, type DemoStep } from './lessonSteps'

import { Button, ButtonLink } from '@/components/ui/Button'
import { CHECKOUT_URL, PAGE_PATH, PRICE_FOUNDING } from '@/content/technicalPmCourse'

import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCircle,
  Database,
  Monitor,
  PenTool,
  Play,
  RotateCcw,
  Server,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const NODE_ICONS = [Monitor, Server, Database]

/** What each step needs before Continue unlocks. */
type StepState = {
  ticked: number[]
  selected: number | null
  checked: boolean
  prompt: string
  ran: boolean
  reflection: string
}

const initialState = (): StepState[] =>
  DEMO_STEPS.map((step) => ({
    ticked: [],
    selected: null,
    checked: false,
    prompt: step.type === 'agent' ? step.prompt : '',
    ran: false,
    reflection: '',
  }))

const canContinue = (step: DemoStep, state: StepState) => {
  if (step.type === 'quiz') return state.checked
  if (step.type === 'agent') return state.ran
  if (step.type === 'reflection') return state.reflection.trim().length >= 10
  return true
}

/**
 * A working copy of the app's course player, with a sample lab and nothing
 * saved: answers live in component state and reset with the page.
 */
export const CoursePlayer = ({ variant = 'page' }: { variant?: 'page' | 'phone' }) => {
  const [index, setIndex] = useState(0)
  const [states, setStates] = useState(initialState)
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  // A new step can be shorter than the last, so bring its top back into view.
  // In the phone only the screen scrolls; on a page the whole page does.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (variant === 'phone') {
      stage.current?.scrollTo({ top: 0 })
      return
    }
    const el = root.current
    // 82px is the sticky navbar (--navbar-height), which covers the top of the page.
    if (el && el.getBoundingClientRect().top < 82) el.scrollIntoView({ block: 'start' })
  }, [index, variant])

  const step = DEMO_STEPS[index]
  const state = states[index]
  const update = (patch: Partial<StepState>) =>
    setStates((all) => all.map((item, i) => (i === index ? { ...item, ...patch } : item)))

  const isLast = index === DEMO_STEPS.length - 1
  const restart = () => {
    setStates(initialState())
    setIndex(0)
  }

  const onNext = () => {
    if (step.type === 'quiz' && !state.checked) {
      update({ checked: true })
      return
    }
    if (!isLast) setIndex(index + 1)
  }

  const nextLabel =
    step.type === 'quiz' && !state.checked ? 'Check answer' : isLast ? null : 'Continue'
  const nextDisabled =
    step.type === 'quiz' && !state.checked ? state.selected === null : !canContinue(step, state)

  return (
    <div ref={root} className={`player player--${variant}`}>
      <div className="player__header">
        <div className="player__bar">
          <span className="player__back">
            <ArrowLeft aria-hidden="true" />
            Back
          </span>
          <span className="player__lab">{DEMO_LESSON.lab}</span>
          <span className="player__count">
            Step {index + 1} of {DEMO_STEPS.length}
          </span>
        </div>
        <div className="player__progress" aria-hidden="true">
          <div
            className="player__progress-fill"
            style={{ width: `${((index + 1) / DEMO_STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <div ref={stage} className="player__stage">
        <article className="player__card" aria-live="polite">
          <header className="player__card-header">
            <p className="player__module">{DEMO_LESSON.module}</p>
            <h3 className="player__title">{step.title}</h3>
          </header>

          <div className="player__body">
            <StepBody step={step} state={state} update={update} />
          </div>

          <footer className="player__footer">
            <div>
              {index > 0 && (
                <Button variant="outline" size="lg" onClick={() => setIndex(index - 1)}>
                  Previous
                </Button>
              )}
            </div>
            {nextLabel ? (
              <Button size="lg" onClick={onNext} disabled={nextDisabled}>
                {nextLabel}
              </Button>
            ) : (
              <Button variant="outline" size="lg" onClick={restart}>
                <RotateCcw aria-hidden="true" />
                Start again
              </Button>
            )}
          </footer>
        </article>
      </div>
    </div>
  )
}

const StepBody = ({
  step,
  state,
  update,
}: {
  step: DemoStep
  state: StepState
  update: (patch: Partial<StepState>) => void
}) => {
  switch (step.type) {
    case 'case':
      return (
        <div className="player__stack">
          <div className="player__message">
            <span className="player__avatar" aria-hidden="true">
              {step.from.initials}
            </span>
            <div>
              <p className="player__message-name">
                {step.from.name} <span className="player__message-role">{step.from.role}</span>
              </p>
              <p className="player__message-text">{step.message}</p>
            </div>
          </div>
          <p className="player__lead">{step.after}</p>
        </div>
      )

    case 'diagram':
      return (
        <div className="player__stack">
          <p className="player__lead">{step.text}</p>
          <ol className="player__diagram">
            {step.nodes.map((node, i) => {
              const Icon = NODE_ICONS[i % NODE_ICONS.length]
              return (
                <li key={node.label} className="player__node">
                  <span className="player__node-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="player__node-label">{node.label}</span>
                  <span className="player__node-detail">{node.detail}</span>
                  {i < step.nodes.length - 1 && (
                    <ArrowRight className="player__node-arrow" aria-hidden="true" />
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      )

    case 'tasks':
      return (
        <div className="player__stack">
          <p className="player__lead">{step.intro}</p>
          <ul className="player__tasks">
            {step.tasks.map((task, i) => {
              const ticked = state.ticked.includes(i)
              return (
                <li key={task}>
                  <button
                    type="button"
                    className={`player__task${ticked ? ' player__task--ticked' : ''}`}
                    aria-pressed={ticked}
                    onClick={() =>
                      update({
                        ticked: ticked ? state.ticked.filter((t) => t !== i) : [...state.ticked, i],
                      })
                    }
                  >
                    <span className="player__task-box" aria-hidden="true">
                      {ticked && <Check />}
                    </span>
                    <span className="player__task-text">{task}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="player__hint">{step.hint}</p>
        </div>
      )

    case 'quiz': {
      const correct = state.selected === step.correctAnswer
      return (
        <div className="player__stack">
          <p className="player__question">{step.question}</p>
          <div className="player__options" role="radiogroup">
            {step.options.map((option, i) => {
              const selected = state.selected === i
              let modifier = ''
              if (state.checked) {
                if (selected)
                  modifier = correct ? ' player__option--right' : ' player__option--wrong'
                else if (i === step.correctAnswer) modifier = ' player__option--answer'
              } else if (selected) modifier = ' player__option--selected'
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={state.checked}
                  className={`player__option${modifier}`}
                  onClick={() => update({ selected: i })}
                >
                  <span>{option}</span>
                  {state.checked && selected && (correct ? <Check /> : <X />)}
                  {state.checked && !selected && i === step.correctAnswer && <Check />}
                </button>
              )
            })}
          </div>
          {state.checked && (
            <div
              className={`player__feedback${correct ? '' : ' player__feedback--retry'}`}
              role="status"
            >
              <p className="player__feedback-title">
                {correct ? 'Well done! That’s correct!' : 'Not quite, but that’s how we learn!'}
              </p>
              <p className="player__feedback-label">Why:</p>
              <p>{step.explanation}</p>
            </div>
          )}
        </div>
      )
    }

    case 'agent':
      return (
        <div className="player__stack">
          <p className="player__lead">{step.intro}</p>
          <label className="player__field-label" htmlFor="player-prompt">
            Your prompt
          </label>
          <textarea
            id="player-prompt"
            className="player__textarea"
            value={state.prompt}
            onChange={(event) => update({ prompt: event.target.value, ran: false })}
            rows={3}
          />
          <div>
            <Button variant="secondary" onClick={() => update({ ran: true })}>
              <Play aria-hidden="true" />
              Run prompt
            </Button>
          </div>
          {state.ran && (
            <div className="player__agent">
              <p className="player__agent-name">
                <Bot aria-hidden="true" />
                AI agent
              </p>
              {step.answer.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="player__agent-note">
                A sample answer for the demo. In the course, your prompt runs on a real AI agent in
                the codebase.
              </p>
            </div>
          )}
        </div>
      )

    case 'reflection':
      return (
        <div className="player__stack">
          <div className="player__icon-tile" aria-hidden="true">
            <PenTool />
          </div>
          <p className="player__lead">{step.description}</p>
          <label className="sr-only" htmlFor="player-reflection">
            Your answer
          </label>
          <textarea
            id="player-reflection"
            className="player__textarea player__textarea--tall"
            placeholder={step.placeholder}
            value={state.reflection}
            onChange={(event) => update({ reflection: event.target.value })}
          />
          <p className="player__hint">
            In the course, your answers are kept in your notes. Here nothing is saved.
          </p>
        </div>
      )

    case 'end':
      return (
        <div className="player__stack player__stack--center">
          <CheckCircle className="player__done" aria-hidden="true" />
          <p className="player__lead">{step.description}</p>
          <div className="player__monday">
            <p className="player__monday-label">Your Monday move</p>
            <p className="player__monday-text">{step.mondayMove}</p>
          </div>
          <div className="player__actions">
            <ButtonLink to={CHECKOUT_URL}>Enrol for {PRICE_FOUNDING}</ButtonLink>
            <ButtonLink to={PAGE_PATH} variant="outline">
              See the full course
            </ButtonLink>
          </div>
        </div>
      )
  }
}
