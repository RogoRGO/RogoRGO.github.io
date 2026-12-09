import { useState } from 'react'

const topics = [
  { command: '/python', answer: 'Facial Similarity Search turns a portrait into a 512-dimensional vector, then searches for faces nearby.', label: 'See the Python project', link: '#face-search' },
  { command: '/team', answer: 'For SpotIT, I helped adapt the frontend so residents could report problems from a phone.', label: 'See SpotIT', link: '#spotit' },
  { command: '/arduino', answer: 'My Arduino builds include a pocket calculator, a mini piano and a dinosaur runner.', label: 'See Dino Run', link: '#dino-run' },
]

export function ProjectBot() {
  const [topic, setTopic] = useState<typeof topics[number]>()
  return <div className="demo">
    <div className="demo-title"><span aria-hidden="true">⌁</span> Project bot</div>
    <div className="demo-actions">{topics.map(item => <button type="button" aria-pressed={topic === item}
      key={item.command} onClick={() => setTopic(item)}>{item.command}</button>)}</div>
    <div className="demo-result" aria-live="polite">
      {topic ? <><p>{topic.answer}</p><a className="textlink" href={topic.link}>{topic.label} ↗</a></> : <p>Choose a command to find a project.</p>}
    </div>
  </div>
}

const sample = '<ul>\n  <li>SpotIT</li>\n  <li>Dino Run</li>\n  <li>AniTrackRN</li>\n</ul>'
export function ScrapingDemo() {
  const [rows, setRows] = useState<string[]>([])
  function toggleResults() {
    if (rows.length) { setRows([]); return }
    const document = new DOMParser().parseFromString(sample, 'text/html')
    setRows(Array.from(document.querySelectorAll('li'), item => item.textContent?.trim() || ''))
  }
  return <div className="demo">
    <div className="demo-title"><span aria-hidden="true">&lt;/&gt;</span> HTML parser</div>
    <pre className="sample-code"><code>{sample}</code></pre>
    <div className="demo-actions"><button type="button" onClick={toggleResults}>{rows.length ? 'Reset example' : 'Extract project names'}</button></div>
    <div className="demo-result" aria-live="polite">{rows.length > 0 && <><p>{rows.length} names extracted</p><ul>{rows.map(name => <li key={name}>{name}</li>)}</ul></>}</div>
  </div>
}
