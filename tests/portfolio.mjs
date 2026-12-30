import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { host: 'localhost', port: 4173, strictPort: true } })
let browser
try {
  browser = await chromium.launch({ channel: 'chrome' })
  for (const width of [320, 400, 768, 851, 1024, 1280, 1536]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(server.resolvedUrls.local[0], { waitUntil: 'domcontentloaded' })
    await page.getByRole('heading', { name: 'Bogdan Rogojan' }).waitFor()
    await page.evaluate(() => document.fonts.ready.then(() => true))

    const broken = await page.locator('a[href^="#"]').evaluateAll(links =>
      links.filter(link => !document.getElementById(link.hash.slice(1))).map(link => link.hash)
    )
    assert.deepEqual(broken, [])
    assert.equal(await page.locator('nav a:visible').count(), 4)
    assert.equal(await page.locator('a[href*="pasinsport.wordpress.com"]').count(), 0)
    assert.equal(await page.locator('#dino-run a[href^="#"]').count(), 0)
    assert.equal(await page.locator('.project a.repo[href^="https://github.com/"]').count(), 3)

    const art = page.locator('.project a.repo > svg')
    assert.equal(await art.count(), 3)
    const clipped = await page.locator('.repo, .controls, .hero-copy, .navbar').evaluateAll(nodes =>
      nodes.filter(node => node.scrollWidth > node.clientWidth + 1 ||
        node.scrollHeight > node.clientHeight + 1).map(node => node.className)
    )
    assert.deepEqual(clipped, [], 'Clipped content at ' + width + 'px')
    const project = await page.locator('#face-search h3').boundingBox()
    console.log('At ' + width + 'px the first project title starts at ' + Math.round(project.y) + 'px')
    if (width >= 1024) assert.ok(project.y < 720, 'Keep the Python project near the top')

    const wave = page.locator('.display path').first()
    await page.locator('.display path[d]').first().waitFor({ state: 'attached' })
    const initial = await wave.getAttribute('d')
    await page.getByRole('button', { name: 'Play C4' }).click()
    await page.keyboard.press('a')
    assert.equal(await page.getByText('Audio unavailable').count(), 0)
    const chip = page.getByRole('button', { name: 'Chip', exact: true })
    await chip.click()
    assert.equal(await chip.getAttribute('aria-pressed'), 'true')
    assert.notEqual(await wave.getAttribute('d'), initial)
    await page.keyboard.press('k')
    await page.getByText('C5 · 523 Hz', { exact: true }).waitFor({ state: 'attached', timeout: 2000 })
    await page.keyboard.press('Escape')
    await page.locator('.pitch').waitFor({ state: 'detached' })
    await page.getByRole('button', { name: 'Play melody' }).click()
    await page.getByRole('button', { name: 'Stop', exact: true }).click()
    await page.getByRole('link', { name: 'See my work' }).click()
    assert.equal(new URL(page.url()).hash, '#work')
    for (const summary of await page.locator('summary').all()) await summary.click()
    assert.equal(await page.locator('details[open] .proof:visible').count(), 3)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    assert.ok(overflow <= 1, 'Page overflows at ' + width + 'px')
    assert.deepEqual(errors, [])
    console.log('Passed at ' + width + 'px: project links, disclosures, piano and layout')
    await page.close()
  }
} finally {
  await browser?.close()
  server.httpServer.close()
}
