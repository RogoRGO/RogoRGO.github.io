import { FiArrowUpRight, FiCpu, FiPlus } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    id: 'face-search',
    name: 'Facial Similarity Search',
    stack: 'Python · PyTorch · Streamlit',
    summary: 'I built a portrait search tool for my computer vision course. Upload a photo and it ranks the closest matches in CelebA.',
    detail: 'I used FaceNet to turn each cropped face into a vector of 512 numbers. I saved the vectors so the app could compare each new photo against the collection using cosine similarity, without processing every image again.',
    repo: 'https://github.com/RogoRGO/AI_Project_University',
    proof: 'https://github.com/RogoRGO/AI_Project_University/blob/main/inference.py',
    proofLabel: 'How I rank matches',
  },
  {
    id: 'spotit',
    name: 'SpotIT',
    stack: 'React · TypeScript · Team project',
    summary: 'Our team built a way for residents to report problems to city hall. I worked on the screens people use to sign in and submit a report from their phone.',
    detail: 'I adapted the login and registration forms for small screens and both color themes. I also reworked the navigation drawer and the layouts for the home and issue-reporting pages on mobile and tablet.',
    repo: 'https://github.com/SpotIT-project/spotit-frontend',
    proof: 'https://github.com/SpotIT-project/spotit-frontend/commit/7b67ca6620834d6cca728a9e7048331d434957e1',
    proofLabel: 'My mobile layout changes',
  },
  {
    id: 'anitrack',
    name: 'AniTrackRN',
    stack: 'React Native · Expo · TypeScript',
    summary: 'I built an anime watchlist for web and mobile. You can look up a series on AniList, rate it and keep your saved list available offline.',
    detail: 'On mobile, I used GraphQL for the AniList search and AsyncStorage for ratings, viewing status and settings. The web version stores the watchlist in the browser.',
    repo: 'https://github.com/RogoRGO/AniTrackRN',
    proof: 'https://github.com/RogoRGO/AniTrackRN/blob/main/mobile/App.tsx',
    proofLabel: 'See the mobile app code',
  },
]

export function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div id="skills">
        <h2 id="work-title">Selected work<span>.</span></h2>
      </div>
      <div className="project-list">
        {projects.map(({ id, name, stack, summary, detail, repo, proof, proofLabel }) => (
          <article id={id} key={id} className="project">
            <div className="project-heading">
              <h3>{name}</h3>
              <p className="meta">{stack}</p>
            </div>
            <div className="project-story">
              <p>{summary}</p>
              <details>
                <summary>What I worked on <FiPlus aria-hidden="true" /></summary>
                <p>{detail}</p>
                <a className="proof" href={proof}>{proofLabel} <FiArrowUpRight aria-hidden="true" /></a>
              </details>
            </div>
            <a className="repo" href={repo} aria-label={name + ' on GitHub'}>
              <FaGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Workbench() {
  return (
    <section id="hardware" className="section workbench" aria-labelledby="bench-title">
      <div className="bench-intro">
        <FiCpu aria-hidden="true" className="chip-icon" />
        <h2 id="bench-title">On the workbench<span>.</span></h2>
      </div>
      <div className="lab-notes">
        <article id="dino-run">
          <h3>Dino Run <span>Arduino</span></h3>
          <p>I recreated the dinosaur runner on a physical board. In the same electronics lab I wired a pocket calculator and a mini piano, working with Arduino UNO R3, R4 and R4 WiFi boards and the Arduino IDE.</p>
        </article>
        <article id="udp-chat">
          <h3>UDP Chat <span>Java</span></h3>
          <p>I tested my Java chat client with a classmate’s Python client over Wi-Fi. We exchanged messages between the two programs and checked the datagrams in Wireshark.</p>
        </article>
        <article id="pasinsport">
          <h3>Pas în Sport <span>OpenCart · WordPress</span></h3>
          <p>I built a sports footwear shop with size options and buying guides. The shop runs locally in XAMPP using the OpenCart files and a local database.</p>
          <details>
            <summary>Shop and blog notes <FiPlus aria-hidden="true" /></summary>
            <p>For the companion WordPress blog I wrote about choosing running shoes and comparing them with gym shoes. Both the shop and the blog are unpublished.</p>
          </details>
        </article>
      </div>
    </section>
  )
}
