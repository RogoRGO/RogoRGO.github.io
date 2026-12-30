import { FiArrowUpRight, FiCpu, FiMessageCircle, FiPlus, FiShoppingBag } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { artwork } from './Artwork'

const projects = [
  {
    id: 'face-search',
    name: 'Facial Similarity Search',
    stack: 'Python · PyTorch · Streamlit',
    summary: 'I built a Python tool that takes a portrait and finds the closest matches in the CelebA dataset.',
    detail: 'I used FaceNet to turn each cropped face into a vector of 512 numbers. I saved the vectors so the app could compare each new photo against the collection using cosine similarity, without processing every image again.',
    repo: 'https://github.com/RogoRGO/AI_Project_University',
    proof: 'https://github.com/RogoRGO/AI_Project_University/blob/main/inference.py',
    proofLabel: 'How I rank matches',
  },
  {
    id: 'spotit',
    name: 'SpotIT',
    stack: 'React · TypeScript · Team project',
    summary: 'Our team built an app for reporting problems to city hall. I worked on the sign-in and reporting screens for phones.',
    detail: 'I adapted the login and registration forms for small screens and both color themes. I also reworked the navigation drawer and the layouts for the home and issue-reporting pages on mobile and tablet.',
    repo: 'https://github.com/SpotIT-project/spotit-frontend',
    proof: 'https://github.com/SpotIT-project/spotit-frontend/commit/7b67ca6620834d6cca728a9e7048331d434957e1',
    proofLabel: 'My mobile layout changes',
  },
  {
    id: 'anitrack',
    name: 'AniTrackRN',
    stack: 'React Native · Expo · TypeScript',
    summary: 'My anime watchlist lets you search AniList, rate a series and check your saved shows offline on web and mobile.',
    detail: 'On mobile, I used GraphQL for the AniList search and AsyncStorage for ratings, viewing status and settings. The web version stores the watchlist in the browser.',
    repo: 'https://github.com/RogoRGO/AniTrackRN',
    proof: 'https://github.com/RogoRGO/AniTrackRN/blob/main/mobile/App.tsx',
    proofLabel: 'See the mobile app code',
  },
] as const

export function Work({ github }: { github: string }) {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div id="skills" className="work-heading">
        <h2 id="work-title">Selected work</h2>
        <a href={github + '?tab=repositories'}>All repositories <FiArrowUpRight aria-hidden="true" /></a>
      </div>
      <div className="project-list">
        {projects.map(({ id, name, stack, summary, detail, repo, proof, proofLabel }) => {
          const Illustration = artwork[id]
          return (
            <article id={id} key={id} className="project">
              <a className="repo" href={repo} aria-label={name + ' on GitHub'}>
                <Illustration />
                <h3>{name}</h3>
                <span><FaGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></span>
              </a>
              <div className="project-story">
                <p className="meta">{stack}</p>
                <p>{summary}</p>
                <details>
                  <summary>What I worked on <FiPlus aria-hidden="true" /></summary>
                  <p>{detail}</p>
                  <a className="proof" href={proof}>{proofLabel} <FiArrowUpRight aria-hidden="true" /></a>
                </details>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function Workbench() {
  return (
    <section id="hardware" className="section workbench" aria-labelledby="bench-title">
      <div className="bench-intro">
        <h2 id="bench-title">On the workbench</h2>
      </div>
      <div className="lab-notes">
        <article id="dino-run">
          <h3><FiCpu aria-hidden="true" />Dino Run</h3>
          <p className="meta">Arduino · Electronics lab</p>
          <p>I built a dinosaur runner, a pocket calculator and the original mini piano in the lab. I worked with Arduino UNO R3, R4 and R4 WiFi boards.</p>
        </article>
        <article id="udp-chat">
          <h3><FiMessageCircle aria-hidden="true" />UDP Chat</h3>
          <p className="meta">Java · In progress</p>
          <p>I tested my Java chat client with a classmate’s Python client over Wi-Fi. We exchanged messages between the two programs and checked the datagrams in Wireshark.</p>
        </article>
        <article id="pasinsport">
          <h3><FiShoppingBag aria-hidden="true" />Pas în Sport</h3>
          <p className="meta">OpenCart · WordPress · Unpublished</p>
          <p>For my e-commerce course, I built a sports shoe store and a blog. The store runs locally in XAMPP with OpenCart and a local database.</p>
          <details>
            <summary>What I wrote <FiPlus aria-hidden="true" /></summary>
            <p>My WordPress guides cover how to choose a running shoe and when to switch to a different pair for the gym.</p>
          </details>
        </article>
      </div>
    </section>
  )
}
