// Illustrations for project links. The artwork contains no photos or user data.
function FaceSearch() {
  const mesh = Array.from({ length: 44 }, (_, row) => {
    const v = row / 43
    const width = Math.sqrt(1 - (2 * v - 1) ** 2) * (v < .56 ? 63 : 63 - 42 * (v - .56))
    return Array.from({ length: 34 }, (_, col) => {
      const angle = (col / 33 - .5) * Math.PI
      const x = width * Math.sin(angle)
      const y = 16 + v * 170
      // Shape the eye sockets, nose, cheeks and lips before rotating the surface.
      function bump(cx: number, cy: number, sx: number, sy: number) {
        return Math.exp(-(((Math.abs(x) - cx) / sx) ** 2 + ((y - cy) / sy) ** 2))
      }
      const z = width * Math.cos(angle) +
        27 * bump(0, 115, 10, 14) + 10 * bump(0, 100, 8, 24) -
        13 * bump(23, 97, 17, 8) + 7 * bump(30, 115, 20, 12) +
        9 * bump(4, 140, 16, 5) + 6 * bump(4, 148, 14, 4)
      return (315 + x * .87 - z * .49).toFixed(1) + ',' + (y + .045 * z).toFixed(1)
    })
  })
  const columns = mesh[0].map((_, i) => mesh.map(row => row[i]))
  return (
    <svg viewBox="0 0 400 204" aria-hidden="true">
      <defs>
        <radialGradient id="face-light" cx=".62" cy=".45" r=".65">
          <stop stopColor="#0d938a" />
          <stop offset="1" stopColor="#04383d" />
        </radialGradient>
        <linearGradient id="face-line" gradientUnits="userSpaceOnUse" x1="243" x2="375">
          <stop stopColor="#c1fff4" />
          <stop offset=".46" stopColor="#65ffdc" />
          <stop offset="1" stopColor="#1fbdcc" stopOpacity=".15" />
        </linearGradient>
        <pattern id="pixel" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".85" fill="#91ffef" opacity=".37" />
        </pattern>
      </defs>
      <rect width="400" height="204" fill="url(#face-light)" />
      <rect width="400" height="204" fill="url(#pixel)" />
      <g fill="none" stroke="url(#face-line)" strokeWidth=".75">
        {mesh.map((row, i) => <polyline key={i} points={row.join(' ')} />)}
        {columns.map((col, i) => <polyline key={i} points={col.join(' ')} opacity=".58" />)}
      </g>
      <path d="M228 40V20h20m106 0h20v20m0 124v20h-20m-106 0h-20v-20" fill="none" stroke="#abfff2" strokeWidth="2" />
      <path className="scan" d="M222 98h160" stroke="#adfff1" strokeWidth="1.7" />
    </svg>
  )
}

function SpotMap() {
  return (
    <svg viewBox="0 0 400 204" aria-hidden="true">
      <defs>
        <pattern id="blocks" width="90" height="67" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect fill="#7162cd" width="90" height="67" />
          <path d="M0 0h90v67H0zM30 0v67M30 24h60M65 24v43" fill="none" stroke="#9d91ee" strokeWidth="3" />
        </pattern>
        <linearGradient id="pin" x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#d2c8ff" />
        </linearGradient>
      </defs>
      <rect width="400" height="204" fill="url(#blocks)" />
      <g fill="none">
        <path d="M90-5L245 209M175 114L425 3M266-16l19 43 118 46M135 180l283-126M324 96l62 129" stroke="#c1b6ff" strokeWidth="5" />
        <path d="M178 -10Q236 35 218 91T250 167T318 218" stroke="#bebcff" strokeWidth="23" />
        <path d="M178 -10Q236 35 218 91T250 167T318 218" stroke="#4f56b8" strokeWidth="18" />
        <path d="M216 179l67-30 7 15 24-11" stroke="#38278c" strokeWidth="7" strokeLinejoin="round" />
        <path d="M216 179l67-30 7 15 24-11" stroke="#fdf9ff" strokeWidth="2.4" strokeDasharray="5 4" />
      </g>
      <circle cx="216" cy="179" r="7" fill="#5737d4" stroke="white" strokeWidth="3" />
      <ellipse cx="314" cy="153" rx="39" ry="15" fill="#4a2bb5" opacity=".55" />
      <ellipse cx="314" cy="153" rx="27" ry="10" fill="#4b2bad" stroke="#e0d8ff" strokeWidth="2" />
      <g className="pin">
        <path d="M314 151C310 146 265 100 265 76a49 49 0 1 1 98 0c0 25-43 70-49 75Z" fill="#463398" transform="translate(2 5)" />
        <path d="M314 151C310 146 265 100 265 76a49 49 0 1 1 98 0c0 25-43 70-49 75Z" fill="url(#pin)" />
        <circle cx="314" cy="75" r="21" fill="#7760ed" />
        <circle cx="314" cy="75" r="11" fill="#4831ac" />
      </g>
    </svg>
  )
}

function Watchlist() {
  return (
    <svg viewBox="0 0 400 204" aria-hidden="true">
      <defs>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="#a34799" />
          <stop offset=".44" stopColor="#ff7786" />
          <stop offset=".8" stopColor="#ffc17e" />
        </linearGradient>
        <pattern id="windows" width="9" height="11" patternUnits="userSpaceOnUse">
          <rect width="4" height="5" fill="#ffb17a" opacity=".6" />
        </pattern>
      </defs>
      <rect width="400" height="204" fill="url(#sunset)" />
      <circle cx="308" cy="98" r="57" fill="#ffe5a4" />
      <path d="M170 63h95l-54 4zm140 25 90-14v11zm-92 23 73-3-47 7zm89-54 76-5-42 6z" fill="#ffe1ce" opacity=".54" />
      <path d="M120 144l58-33 33 17 42-16 35 28 27-9 24 6 61-30v97H120Z" fill="#c86182" />
      <path d="M160 163h25v-29h29v28h47v-17h24v10h21v-29h20v22h25v-38h26v27h23v67H160Z" fill="#803f70" />
      <path d="M154 204v-30h55v-17h38v25h39v-21h32v18h21v-40h36v-14h28v79Z" fill="#352041" />
      <path d="M215 163h26v19h-26zM345 145h26v31h-26zM292 168h16v13h-16z" fill="url(#windows)" />
      <g stroke="#321d41" fill="none">
        <path d="M260 205l-7-153m-15 9 31-2m-30 16 32-2M388 204l-5-176m-15 8 30-2m-32 19 34-2" strokeWidth="4" />
        <path d="M0 34Q107 120 242 60Q317 72 373 36L405 10M129 10q41 51 115 65Q302 84 390 36M159 0q28 43 105 59Q340 97 400 50M147 192Q207 87 275 72" />
        <path className="birds" d="M290 33q5 0 7 5 1-5 7-6m12-8q3 0 5 3 2-4 5-4m-1 16q5 1 7 4 2-4 7-5" strokeWidth="1.8" />
      </g>
    </svg>
  )
}

export const artwork = {
  'face-search': FaceSearch,
  spotit: SpotMap,
  anitrack: Watchlist,
}
