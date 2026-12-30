import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowDown, FiPlay, FiSquare } from 'react-icons/fi'
import './piano.css'

const pianoKeys = [
  { note: 'C4', key: 'a' }, { note: 'C♯4', key: 'w', after: 1 },
  { note: 'D4', key: 's' }, { note: 'D♯4', key: 'e', after: 2 },
  { note: 'E4', key: 'd' }, { note: 'F4', key: 'f' },
  { note: 'F♯4', key: 't', after: 4 }, { note: 'G4', key: 'g' },
  { note: 'G♯4', key: 'y', after: 5 }, { note: 'A4', key: 'h' },
  { note: 'A♯4', key: 'u', after: 6 }, { note: 'B4', key: 'j' },
  { note: 'C5', key: 'k' },
]
const phrase = [0, 4, 7, 9, 7, 4, 2, 0]
type Tone = 'Soft' | 'Chip'

const frequencyFor = (index: number) => 440 * 2 ** ((index - 9) / 12)

// A stylized ribbon, with its density driven by the current note's pitch.
function Waveform({ active, tone }: { active: number | null; tone: Tone }) {
  const panel = useRef<SVGSVGElement>(null)
  const phase = useRef(0)
  useEffect(() => {
    const svg = panel.current!
    const lines = svg.querySelectorAll('path')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cycles = active === null ? 2 : 2 + frequencyFor(active) / 135
    let visible = false
    let frame = 0
    let previous = 0

    function draw() {
      const time = phase.current
      lines.forEach((path, j) => {
        const depth = j / (lines.length - 1)
        const points = []
        for (let x = 0; x <= 480; x += 3) {
          const t = x / 480
          const a = 2 * Math.PI * cycles * t - time + 2.6 * depth
          const wave = tone === 'Soft' ? Math.sin(a) : Math.tanh(3 * Math.sin(a))
          const envelope = Math.sin(Math.PI * t) * (active === null ? 29 : 38)
          const modulation = .7 + .28 * Math.sin(t * 11 + time * .6 + depth * 2)
          const y = 42 + envelope * (wave * modulation + (depth - .5) * .32)
          points.push(x + ',' + y.toFixed(1))
        }
        path.setAttribute('d', 'M' + points.join(' '))
      })
    }

    function tick(now: number) {
      if (now - previous >= 40) {
        phase.current += Math.min(now - previous, 80) * (active === null ? .001 : .006)
        previous = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !motion.matches) frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    draw()
    observer.observe(svg)
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', sync)
      cancelAnimationFrame(frame)
    }
  }, [active, tone])

  return (
    <svg ref={panel} viewBox="0 0 480 84" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wave-ink">
          <stop stopColor="#52ffb6" />
          <stop offset=".4" stopColor="#52edff" />
          <stop offset=".75" stopColor="#9385ff" />
          <stop offset="1" stopColor="#e996ff" />
        </linearGradient>
      </defs>
      <g stroke="url(#wave-ink)" strokeWidth="1.45">
        {Array.from({ length: 14 }, (_, i) => <path key={i} opacity={.27 + .65 * i / 13} />)}
      </g>
    </svg>
  )
}

function Piano() {
  const audio = useRef<AudioContext | null>(null)
  const timers = useRef<number[]>([])
  const release = useRef<number | undefined>(undefined)
  const [tone, setTone] = useState<Tone>('Soft')
  const [active, setActive] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  function clearSequence() {
    timers.current.forEach(timer => window.clearTimeout(timer))
    timers.current = []
    window.clearTimeout(release.current)
  }

  function stop() {
    clearSequence()
    setPlaying(false)
    setActive(null)
  }

  useEffect(() => {
    const hide = () => {
      if (document.hidden) stop()
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      clearSequence()
      void audio.current?.close()
      audio.current = null
    }
  }, [])

  function sound(index: number) {
    setActive(index)
    window.clearTimeout(release.current)
    release.current = window.setTimeout(() => setActive(null), 255)
    try {
      audio.current ??= new AudioContext()
      const context = audio.current
      if (context.state === 'suspended') {
        void context.resume().then(() => setMuted(false)).catch(() => setMuted(true))
      }
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      const now = context.currentTime
      oscillator.type = tone === 'Soft' ? 'triangle' : 'square'
      oscillator.frequency.value = frequencyFor(index)
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(tone === 'Soft' ? .19 : .065, now + .012)
      gain.gain.exponentialRampToValueAtTime(.0001, now + .52)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start(now)
      oscillator.stop(now + .54)
    } catch {
      setMuted(true)
    }
  }

  function tap(index: number) {
    stop()
    sound(index)
  }

  function togglePhrase() {
    stop()
    if (playing) return
    setPlaying(true)
    sound(phrase[0])
    timers.current = phrase.slice(1).map((index, step) =>
      window.setTimeout(() => sound(index), 310 * (step + 1))
    )
    timers.current.push(window.setTimeout(stop, 310 * phrase.length))
  }

  function playKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
    if (event.key === 'Escape') { stop(); return }
    const index = pianoKeys.findIndex(item => item.key === event.key.toLowerCase())
    if (index >= 0) {
      event.preventDefault()
      tap(index)
    }
  }

  const frequency = active === null ? null : Math.round(frequencyFor(active))
  return (
    <figure className="piano-figure">
      <div className="instrument" onKeyDown={playKey} role="group" aria-label="Playable mini piano">
        <div className="chassis">
          <div className="controls">
            <strong className="maker">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M3 9v4m4-8v12m4-15v18m4-13v8m4-6v4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              Mini Piano
            </strong>
            <div className="tones" role="group" aria-label="Piano tone">
              {(['Soft', 'Chip'] as const).map(value => (
                <button key={value} type="button" aria-pressed={tone === value}
                  onClick={() => { stop(); setTone(value) }}>{value}</button>
              ))}
            </div>
            <button type="button" className="play-phrase" onClick={togglePhrase}>
              {playing ? <FiSquare aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
              {playing ? 'Stop' : 'Play melody'}
            </button>
          </div>
          <div className="display" aria-hidden="true">
            <Waveform active={active} tone={tone} />
            {active !== null && <span className="pitch">{pianoKeys[active].note} · {frequency} Hz</span>}
          </div>
          <div className="keys">
            {pianoKeys.map(({ note, key, after }, index) => (
              <button type="button" key={key} className={after ? 'black-key' : 'white-key'}
                style={after ? { left: (after * 12.5) + '%' } : undefined}
                data-sounding={active === index} aria-label={'Play ' + note}
                aria-keyshortcuts={key} onClick={event => {
                  event.currentTarget.focus({ preventScroll: true })
                  tap(index)
                }}>
                <span aria-hidden="true">{key.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <figcaption>
        <span>My Arduino piano, rebuilt for the web.</span>
        <span className="input-hint">{muted ? 'Audio unavailable' : 'Tap a key, then try A–K.'}</span>
      </figcaption>
    </figure>
  )
}

export function Hero({ github, linkedin }: { github: string; linkedin: string }) {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-copy">
        <h1>Bogdan <span>Rogojan<span aria-hidden="true">.</span></span></h1>
        <p>I study computer engineering in Oradea and work in IT support. I use <strong>Python</strong> for computer vision and <strong>Arduino</strong> for projects you can play with.</p>
        <div className="actions">
          <a className="button primary" href="#work">See my work <FiArrowDown aria-hidden="true" /></a>
          <a className="social" aria-label="GitHub" href={github}><FaGithub aria-hidden="true" /></a>
          <a className="social" aria-label="LinkedIn" href={linkedin}><FaLinkedinIn aria-hidden="true" /></a>
        </div>
      </div>
      <Piano />
    </section>
  )
}
