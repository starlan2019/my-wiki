import { chromium } from 'playwright-core'

const base = 'http://127.0.0.1:4173'
const out = (name) => `C:/Users/one/Desktop/my-wiki/.preview-tmp/${name}`
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars'],
})

async function settle(page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(500)
}

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await desktop.newPage()

await page.goto(`${base}/`)
await settle(page)
await page.screenshot({ path: out('now-home-viewport.png') })
await page.screenshot({ path: out('now-home-full.png'), fullPage: true })

await page.goto(`${base}/story/`)
await settle(page)
await page.screenshot({ path: out('now-story.png') })

await page.getByRole('tab', { name: '图鉴与词典' }).click()
await page.waitForTimeout(400)
await page.screenshot({ path: out('now-dictionary.png') })

await page.goto(`${base}/story/chapter-1/`)
await settle(page)
await page.screenshot({ path: out('now-chapter1.png') })

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})
const m = await mobile.newPage()
await m.goto(`${base}/`)
await settle(m)
await m.screenshot({ path: out('now-home-mobile.png'), fullPage: true })
const metrics = await m.evaluate(() => ({
  innerWidth: window.innerWidth,
  clientWidth: document.documentElement.clientWidth,
  scrollWidth: document.documentElement.scrollWidth,
  bodyScrollWidth: document.body.scrollWidth,
}))
console.log('mobile metrics', JSON.stringify(metrics))

await m.goto(`${base}/story/`)
await settle(m)
await m.screenshot({ path: out('now-story-mobile.png'), fullPage: true })

await browser.close()
