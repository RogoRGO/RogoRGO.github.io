import React from 'react'
import { createRoot } from 'react-dom/client'
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import { Hero, useMotion } from './Hero'
import { Work, Workbench } from './Work'
import './style.css'

const github = 'https://github.com/RogoRGO'
const linkedin = 'https://www.linkedin.com/in/rogojan-bogdan-174a5536a/'

function Portfolio() {
  const motion = useMotion()
  return (
    <div data-motion={motion.moving ? 'on' : 'off'}>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="header">
        <div className="wrap navbar">
          <a className="brand" href="#top">Rogo<span>.dev</span></a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#hardware">Workbench</a>
            <a href="#about">About</a>
            <a className="nav-contact" href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="top" className="wrap">
        <Hero {...motion} github={github} linkedin={linkedin} />
        <Work />
        <Workbench />
        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="portrait">
            <img src="https://avatars.githubusercontent.com/u/219834051?v=4&amp;s=240" alt="Bogdan Rogojan" loading="lazy" width="104" height="104" />
            <h2 id="about-title">About me<span>.</span></h2>
          </div>
          <div>
            <p>I study computer engineering at the University of Oradea and work at an IT service desk. My earlier work at Datlas involved customer support, data processing and internal documents.</p>
            <p>I speak Romanian, Italian and English. My usual starting point for a new project is Python in VS Code.</p>
          </div>
        </section>
        <section id="contact" className="section contact">
          <h2>Get in touch<span>.</span></h2>
          <div className="actions">
            <a className="button primary" href={linkedin}>Connect on LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
            <a className="button" href={github}>GitHub <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <span>Bogdan Rogojan</span>
          <a href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><Portfolio /></React.StrictMode>)
