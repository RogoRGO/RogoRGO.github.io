import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowDownRight, FiPlay, FiSquare } from 'react-icons/fi'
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
            <div className="maker"><strong>Mini Piano</strong><span>Rogo / Oradea</span></div>
            <div className="display" aria-hidden="true">
              <strong>{active === null ? '—' : pianoKeys[active].note}</strong>
              <span>{frequency ? frequency + ' Hz' : tone.toUpperCase()}</span>
            </div>
            <div className="speaker" aria-hidden="true" />
          </div>
          <div className="console-row">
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
          <div className="keys">
            {pianoKeys.map(({ note, key, after }, index) => (
              <button type="button" key={key} className={after ? 'black-key' : 'white-key'}
                style={after ? { left: (after * 12.5) + '%' } : undefined}
                data-sounding={active === index} aria-label={'Play ' + note}
                aria-keyshortcuts={key} onClick={() => tap(index)}>
                <span aria-hidden="true">{key.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <figcaption>
        <span>My Arduino mini piano, reimagined for the web.</span>
        <span className="input-hint">{muted ? 'Audio unavailable' : 'Tap a key, then try A–K.'}</span>
      </figcaption>
    </figure>
  )
}

export function Hero({ github, linkedin }: { github: string; linkedin: string }) {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-copy">
        <h1>Bogdan <em>Rogojan</em></h1>
        <p>I study computer engineering in Oradea and work at an IT service desk. My main language is <strong>Python</strong>. In the electronics lab, I’ve built a calculator, a game and a tiny piano.</p>
        <div className="actions">
          <a className="button primary" href="#work">See my work <FiArrowDownRight aria-hidden="true" /></a>
          <a className="social" aria-label="GitHub" href={github}><FaGithub aria-hidden="true" /></a>
          <a className="social" aria-label="LinkedIn" href={linkedin}><FaLinkedinIn aria-hidden="true" /></a>
        </div>
      </div>
      <Piano />
    </section>
  )
}
