import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Terrain } from './Terrain'
import './style.css'

const github = 'https://github.com/RogoRGO'
const linkedin = 'https://www.linkedin.com/in/rogojan-bogdan-174a5536a/'
const skillGroups = {
  Software: [
    ['Languages', 'Python · C · C++ · C# · Java · Kotlin · JavaScript · TypeScript · SQL · MATLAB'],
    ['Web & mobile', 'React · React Native · Vite · Ionic · Expo · Node.js · Tailwind CSS'],
    ['Vision & data', 'PyTorch · FaceNet · Streamlit · SQLite · PostgreSQL · MySQL · MongoDB · Oracle Database'],
  ],
  Hardware: [
    ['Boards', 'Arduino UNO R3 · UNO R4 · UNO R4 WiFi'],
    ['Practice', 'Connecting modules · programming microcontrollers · working with electronic components'],
    ['Lab builds', 'Pocket calculator · mini piano · Dino Run'],
  ],
  Tools: [
    ['Daily setup', 'Python in Visual Studio Code · Git'],
    ['Development', 'IntelliJ IDEA · Android Studio · Arduino IDE · Embarcadero · Docker'],
    ['Design & databases', 'Figma · Oracle APEX · phpMyAdmin'],
  ],
} as const
type Category = keyof typeof skillGroups
function Skills() {
  const [active,setActive]=useState<Category>('Software')
  return <section id="skills" className="section"><h2>Skills & tools<span>.</span></h2>
    <div className="switch" role="group" aria-label="Skill category">{(Object.keys(skillGroups) as Category[]).map(k=><button type="button" aria-pressed={k===active} aria-controls="skills-content" onClick={()=>setActive(k)} key={k}>{k}</button>)}</div>
    <dl id="skills-content" className="skill-list">{skillGroups[active].map(([label,txt])=><div key={label}><dt>{label}</dt><dd>{txt}</dd></div>)}</dl></section>
}
function ProjectArt({kind}:{kind:'spot'|'face'|'dino'}) {
  if(kind==='dino') return <div aria-hidden="true" className="art dino"><div className="lcd"><div className="pixel-dino"/><div className="cactus"/><i/></div></div>
  if(kind==='spot') return <div aria-hidden="true" className="art map"><div className="streets"/><i className="pin one"/><i className="pin two"/><i className="pin three"/></div>
  return <div className="art vision" aria-hidden="true"><div className="matrix"/><div className="scan"><img src="https://avatars.githubusercontent.com/u/219834051?v=4&amp;s=240" alt="" loading="lazy"/><i/></div></div>
}
function Portfolio(){
  return <>
    <a className="skip" href="#work">Skip to projects</a>
    <header className="header"><div className="wrap navbar"><a className="brand" href="#top"><b aria-hidden="true">&lt;/&gt;</b> Rogo<span>.dev</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#skills">Skills</a><a href="#about">About</a><a className="nav-contact" href="#contact">Contact</a></nav></div></header>
    <main id="top"><div className="wrap">
    <section className="hero" aria-label="Introduction">
      <div className="hero-copy"><div className="intro"><i/> Hi, I'm Bogdan Rogojan</div><h1>Code <em>&</em><br/>circuits<span>.</span></h1>
      <p>Computer engineering student in Oradea and IT service desk professional. I build with Python, React, and the electronics on my workbench.</p>
      <div className="actions"><a className="button primary" href="#work">Explore my work</a><a className="button" href={linkedin}>LinkedIn</a></div></div>
      <figure className="terrain"><div className="plot"><Terrain/></div><figcaption><span className="sample-line"/> Procedural terrain <span className="figure-type">Canvas 2D</span></figcaption></figure>
    </section>
    <section id="work" className="section"><div className="section-title"><h2>Selected work<span>.</span></h2><a className="quiet" href={github+'?tab=repositories'}>All repositories</a></div>
      <div className="project-grid">
        <article><ProjectArt kind="spot"/><div className="project-body"><small>Web development · Team</small><h3>SpotIT</h3><p>A civic reporting app that connects residents with city hall. I adapted sign-in, registration, and issue reporting for mobile screens.</p><a className="textlink" href="https://github.com/SpotIT-project/spotit-frontend">Explore the frontend</a></div></article>
        <article><ProjectArt kind="face"/><div className="project-body"><small>Computer vision · Python</small><h3>Facial Similarity Search</h3><p>Upload a portrait and compare it with faces from CelebA. FaceNet encodes each face in 512 dimensions to find the closest matches.</p><a className="textlink" href={github+'/AI_Project_University'}>View source code</a></div></article>
        <article><ProjectArt kind="dino"/><div className="project-body"><small>Embedded systems · Arduino</small><h3>Dino Run</h3><p>I recreated the dinosaur runner on a physical Arduino. It belongs to a series of lab builds that also includes a pocket calculator and a mini piano.</p><a className="textlink" href="#hardware" >Workbench notes</a></div></article>
      </div>
      <h3 className="subheading">More projects</h3>
      <div className="more-list">
      <div><h4><a href="https://pasinsport.wordpress.com/">PasInSport · WordPress</a></h4><span className="meta">E-commerce · EC</span><p>The public WordPress site covers sports footwear. I also built an unpublished OpenCart shop with a blog, product sizes, and buying guides. The shop runs locally through XAMPP using the saved OpenCart files and a local database.</p></div>
      <div><h4>Java UDP Chat</h4><span className="meta">Networking · RC</span><p>I tested a Java chat client against a classmate’s Python client over a shared Wi-Fi hotspot. The lab also covered Wireshark captures and UDP throughput on localhost and a virtual network.</p></div>
      <div><h4><a href={github+'/AniTrackRN'}>AniTrackRN</a></h4><span className="meta">Mobile · TypeScript</span><p>An anime watchlist for web and mobile. The mobile app uses AniList and stores ratings and watch status locally for offline access.</p></div>
      </div>
    </section>
    <Skills/>
    <section id="about" className="section about"><div><h2>About me<span>.</span></h2><p>I study computer engineering at the University of Oradea and work at an IT service desk. My background at Datlas includes customer support, data processing, and internal document management.</p><p>I speak Romanian, Italian, and English. When I start a software project, I usually reach for Python and VS Code.</p></div>
      <aside id="hardware"><div className="chip-icon" aria-hidden="true">µ</div><h3>On the workbench</h3><p>In the electronics lab I’ve used UNO R3 and R4 boards, including the R4 WiFi. I connect the components, program the board in the Arduino IDE, and test the result on the hardware.</p></aside>
    </section>
    <section id="contact" className="contact"><div><h2>Get in touch<span>.</span></h2><p>For a conversation about my projects, find me on LinkedIn.</p></div><div className="actions"><a className="button primary" href={linkedin}>Connect on LinkedIn</a><a className="button" href={github}>GitHub</a></div></section>
    </div></main><footer><div className="wrap"><span>Bogdan Rogojan</span><a href="#top">Back to top</a></div></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><Portfolio/></React.StrictMode>)
