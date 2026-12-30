import React from 'react'
import { createRoot } from 'react-dom/client'
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import { Hero } from './Hero'
import { Work, Workbench } from './Work'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/dm-sans'
import './style.css'

const github = 'https://github.com/RogoRGO'
const linkedin = 'https://www.linkedin.com/in/rogojan-bogdan-174a5536a/'

function Portfolio() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="header">
        <div className="wrap navbar">
          <a className="brand" href="#top" aria-label="Rogo.dev">
            <img src="/mark.svg" alt="" width="31" height="31" />Rogo<span>.dev</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#hardware">Workbench</a>
            <a href="#about">About</a>
            <a className="nav-contact" href="#contact">Contact <FiArrowUpRight aria-hidden="true" /></a>
          </nav>
        </div>
      </header>
      <main id="top" className="wrap">
        <Hero github={github} linkedin={linkedin} />
        <Work github={github} />
        <Workbench />
        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="portrait">
            <img src="https://avatars.githubusercontent.com/u/219834051?v=4&amp;s=240" alt="Bogdan Rogojan" loading="lazy" width="104" height="104" />
            <h2 id="about-title">About me</h2>
          </div>
          <div>
            <p>I’m in my final year of computer engineering at the University of Oradea. Alongside my degree I work at an IT service desk. At Datlas, I worked in customer support and data processing.</p>
            <p>I usually start a project with Python in VS Code. Outside the editor, I speak Romanian, Italian and English.</p>
          </div>
        </section>
        <section id="contact" className="section contact">
          <h2>Get in touch<span aria-hidden="true">.</span></h2>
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
    </>
  )
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><Portfolio /></React.StrictMode>)
