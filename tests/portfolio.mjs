import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { host: 'localhost', port: 4173, strictPort: true } })
let browser
try {
  browser = await chromium.launch({ channel: 'chrome' })
  for (const width of [320, 400, 768, 1280]) {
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
    assert.equal(await page.locator('a[href*="pasinsport.wordpress.com"]').count(), 0)
    assert.equal(await page.locator('#dino-run a[href^="#"]').count(), 0)
    assert.equal(await page.locator('.project a.repo[href^="https://github.com/"]').count(), 3)

    await page.getByRole('button', { name: 'Play C4' }).click()
    await page.keyboard.press('a')
    assert.equal(await page.getByText('Audio unavailable').count(), 0)
    await page.getByRole('button', { name: 'Chip', exact: true }).click()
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
