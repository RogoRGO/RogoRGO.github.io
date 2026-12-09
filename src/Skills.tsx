import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { IconType } from 'react-icons'
import {
  FaAndroid, FaBrain, FaCode, FaCss3Alt, FaDatabase, FaDocker, FaGitAlt,
  FaGithub, FaHtml5, FaJava, FaLayerGroup, FaMicrochip, FaNodeJs,
  FaPython, FaReact, FaRobot, FaServer, FaTerminal, FaWordpress,
} from 'react-icons/fa'
import {
  SiArduino, SiC, SiCplusplus, SiExpo, SiFigma, SiIonic, SiJavascript,
  SiKotlin, SiMongodb, SiMysql, SiPostgresql, SiPytorch, SiSqlite,
  SiStreamlit, SiTailwindcss, SiTypescript, SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { ProjectBot, ScrapingDemo } from './SkillDemos'

type Tool = [name: string, icon: IconType, color: string]
type Category = {
  title: string
  icon: IconType
  note: string
  tools?: Tool[]
  demo?: 'bot' | 'scraper'
}
const groups: Category[] = [
  {
    title: 'Languages', icon: FaCode,
    note: 'Python is my first choice. Java took me into networking, and C and C++ took me closer to the hardware.',
    tools: [
      ['Python', FaPython, '#ffd05d'], ['C', SiC, '#75a9d8'], ['C++', SiCplusplus, '#82b9ff'],
      ['C#', FaCode, '#c6a2ff'], ['JavaScript', SiJavascript, '#f3d95a'], ['TypeScript', SiTypescript, '#65acff'],
      ['Java', FaJava, '#ff997c'], ['Kotlin', SiKotlin, '#c7a2ff'], ['SQL', FaDatabase, '#84d8cd'],
      ['MATLAB', FaTerminal, '#f2a774'],
    ],
  },
  {
    title: 'Frontend', icon: FaReact,
    note: 'I worked on the mobile layouts for SpotIT and built AniTrackRN for looking up anime and keeping a watchlist.',
    tools: [
      ['React', FaReact, '#6dd9ef'], ['React Native', FaReact, '#9accff'], ['Ionic', SiIonic, '#7bafff'],
      ['HTML', FaHtml5, '#ff9474'], ['CSS', FaCss3Alt, '#80bfff'], ['Tailwind CSS', SiTailwindcss, '#68ddeb'],
      ['Vite', SiVite, '#bc9aff'], ['Expo', SiExpo, '#e1e3ff'], ['Figma', SiFigma, '#ff9db7'],
    ],
  },
  {
    title: 'Backend', icon: FaServer,
    note: 'My database work spans relational tables and document collections. For small local applications I use SQLite.',
    tools: [
      ['Node.js', FaNodeJs, '#95db82'], ['PostgreSQL', SiPostgresql, '#94c9ef'], ['MySQL', SiMysql, '#80c6d9'],
      ['SQLite', SiSqlite, '#8cd7ed'], ['MongoDB', SiMongodb, '#86d29b'], ['Oracle Database', FaDatabase, '#f69c92'],
      ['Docker', FaDocker, '#74baff'],
    ],
  },
  { title: 'Bots', icon: FaRobot, note: 'Try a small rule-based project guide. Each command opens a different part of my portfolio.', demo: 'bot' },
  { title: 'Web scraping', icon: FaCode, note: 'Try extracting project names from an HTML snippet. This example runs entirely in your browser.', demo: 'scraper' },
  {
    title: 'Platforms', icon: FaLayerGroup,
    note: 'Most days I use Python in VS Code. For Android builds, Arduino boards and my local OpenCart shop, I switch to dedicated tools.',
    tools: [
      ['VS Code', VscVscode, '#80baff'], ['Git', FaGitAlt, '#ff9a83'], ['GitHub', FaGithub, '#e6e4fb'],
      ['Android Studio', FaAndroid, '#91dc9f'], ['IntelliJ IDEA', FaTerminal, '#cc9cff'], ['WordPress', FaWordpress, '#95caea'],
      ['OpenCart / XAMPP', FaServer, '#ffba82'], ['Arduino IDE', SiArduino, '#8bddd2'],
      ['Embarcadero', FaCode, '#f5a4aa'], ['Oracle APEX', FaDatabase, '#f69c92'], ['phpMyAdmin', FaDatabase, '#e5c290'],
    ],
  },
  {
    title: 'Hardware', icon: FaMicrochip,
    note: 'I wired and programmed physical Arduino boards to make a pocket calculator, a mini piano and a version of Dino Run.',
    tools: [
      ['UNO R3', SiArduino, '#8bddd2'], ['UNO R4', SiArduino, '#8bddd2'], ['UNO R4 WiFi', SiArduino, '#8bddd2'],
      ['Microcontrollers', FaMicrochip, '#a4f6bd'], ['Electronic modules', FaMicrochip, '#e5c290'],
    ],
  },
  {
    title: 'Computer vision', icon: FaBrain,
    note: 'For Facial Similarity Search, I used face embeddings to compare a portrait with images from CelebA.',
    tools: [
      ['PyTorch', SiPytorch, '#ffa189'], ['FaceNet', FaBrain, '#bda2ff'], ['Streamlit', SiStreamlit, '#ffa1a6'],
    ],
  },
]
export function Skills() {
  const [selected, setSelected] = useState(0)
  const group = groups[selected]
  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = { ArrowRight: (index + 1) % groups.length, ArrowLeft: (index - 1 + groups.length) % groups.length, Home: 0, End: groups.length - 1 }
    const next = moves[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    document.getElementById('tab-' + next)?.focus()
  }

  return <section id="skills" className="section skills">
    <h2>Skills & tools<span>.</span></h2>
    <div className="skill-tabs" role="tablist" aria-label="Technology categories">
      {groups.map(({ title, icon: Icon }, index) => <button
        key={title} type="button" role="tab" id={'tab-' + index} aria-selected={selected === index}
        aria-controls="skill-panel" tabIndex={selected === index ? 0 : -1}
        onClick={() => setSelected(index)} onKeyDown={event => moveFocus(event, index)}
      ><Icon aria-hidden="true"/>{title}</button>)}
    </div>
    <div id="skill-panel" role="tabpanel" aria-labelledby={'tab-' + selected} tabIndex={0}>
      <div key={group.title} className="skill-layout">
        <div className="skill-context"><h3>{group.title}</h3><p>{group.note}</p></div>
        {group.demo === 'bot' ? <ProjectBot/> : group.demo === 'scraper' ? <ScrapingDemo/> : <ul className="tool-grid">
          {group.tools?.map(([name, Icon, color], index) => <li key={name} style={{'--tool-color': color, '--order': index} as CSSProperties}>
            <Icon aria-hidden="true"/><span>{name}</span>
          </li>)}
        </ul>}
      </div>
    </div>
  </section>
}
