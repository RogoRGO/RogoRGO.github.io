import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedinIn, FaPause, FaPlay } from 'react-icons/fa'
import { Terrain } from './Terrain'

const words = ['Python', 'Arduino', 'React']
export function useMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return { moving: !reduced && !paused, reduced, toggle: () => setPaused(value => !value) }
}

type HeroProps = ReturnType<typeof useMotion> & { github: string; linkedin: string }
export function Hero({ moving, reduced, toggle, github, linkedin }: HeroProps) {
  const section = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(true)
  const [word, setWord] = useState(0)
  const [mode, setMode] = useState<'peaks' | 'waves'>('peaks')
  useEffect(() => {
    if (!section.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!moving || !visible) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setWord(index => (index + 1) % words.length)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [moving, visible])

  return <section ref={section} className="hero" aria-label="Introduction">
    <div className="hero-copy">
      <div className="intro"><i/> Hi, I’m Bogdan Rogojan</div>
      <h1 aria-label="I build with Python, Arduino and React.">
        <span aria-hidden="true" className="hero-line">I build with</span>
        <span aria-hidden="true" className="hero-line word-slot"><em key={word}>{words[word]}<b>.</b></em></span>
      </h1>
      <p>I study computer engineering in Oradea and work at an IT service desk. My workbench spans computer vision, mobile apps and physical circuits.</p>
      <div className="actions"><a className="button primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
        <a className="social" aria-label="GitHub" href={github}><FaGithub aria-hidden="true"/></a>
        <a className="social" aria-label="LinkedIn" href={linkedin}><FaLinkedinIn aria-hidden="true"/></a></div>
    </div>
    <figure className="terrain">
      <div className="scope-head"><span>Signal terrain</span><span className="scope-indicator"><i/> {moving ? 'Live' : 'Still'}</span></div>
      <div className="plot"><Terrain moving={moving && visible} mode={mode}/></div>
      <figcaption>
        <div className="view-options" role="group" aria-label="Terrain shape">
          <button type="button" aria-pressed={mode === 'peaks'} onClick={() => setMode('peaks')}>Peaks</button>
          <button type="button" aria-pressed={mode === 'waves'} onClick={() => setMode('waves')}>Waves</button>
        </div>
        {!reduced && <button type="button" className="motion-button" onClick={toggle}>
          {moving ? <FaPause aria-hidden="true"/> : <FaPlay aria-hidden="true"/>}{moving ? 'Pause motion' : 'Resume motion'}
        </button>}
      </figcaption>
    </figure>
  </section>
}
