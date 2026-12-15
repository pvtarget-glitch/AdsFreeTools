import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { PDFDocument } from 'pdf-lib'
import { preview } from 'vite'

const base = process.env.VITE_BASE || '/AdsFreeTools/'
const host = '127.0.0.1'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
})
let server
try {
  if (!process.env.PREVIEW_URL)
    server = await preview({ base, preview: { host, port: 4174 } })
  const site =
    process.env.PREVIEW_URL ||
    'http://' + host + ':' + server.httpServer.address().port + base
  const page = await browser.newPage({ serviceWorkers: 'block' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (!r.ok() && r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (
      ['http:', 'https:'].includes(url.protocol) &&
      url.origin !== new URL(site).origin
    ) {
      errors.push('Unexpected request: ' + url.origin)
      return route.abort()
    }
    return route.continue()
  })

  async function open(path) {
    const route = '/tools/' + path
    await page.goto(site + '#' + route)
    await page.waitForFunction(route => {
      const app = document.querySelector('#app')
      return app?.__vue_app__?.config.globalProperties.$route?.path === route &&
        app.querySelector('main h1')?.textContent.trim()
    }, route, { timeout: 10000 })
  }
  await open('csv-to-json')
  await page.selectOption('#delimiter', { label: 'Tab' })
  await page.fill('#input', 'name\tcity\nAda\tLondon')
  assert.deepEqual(
    JSON.parse(await page.locator('textarea').nth(1).inputValue()),
    [{ name: 'Ada', city: 'London' }],
  )
  await open('json-to-csv')
  await page.selectOption('#delimiter', { label: 'Tab' })
  await page.fill('#input', '[{"name":"Ada","city":"London"}]')
  const csv = await page.locator('textarea').nth(1).inputValue()
  assert.equal(csv, '"name"\t"city"\n"Ada"\t"London"')

  const pdf = await PDFDocument.create()
  pdf.addPage().drawText('Local PDF check', { x: 60, y: 680 })
  const fixture = {
    name: 'smoke.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from(await pdf.save()),
  }
  await open('pdf-to-text')
  await page.locator('#file-input').setInputFiles(fixture)
  await page.waitForFunction(
    () =>
      document
        .querySelector('main textarea')
        ?.value.includes('Local PDF check'),
    null,
    { timeout: 15000 },
  )
  await open('pdf-to-images')
  await page.locator('#file-input').setInputFiles(fixture)
  await page.locator('.btn-convert').click()
  await page.waitForFunction(
    () =>
      !![...document.images].find(
        (img) =>
          img.src.startsWith('data:image/') && img.complete && img.naturalWidth,
      ),
    null,
    { timeout: 15000 },
  )

  // Use a clean context with the generated PWA service worker enabled.
  const offline = await browser.newContext()
  const offlinePage = await offline.newPage()
  await offlinePage.goto(site + '#/tools/json-formatter')
  await offlinePage.waitForFunction(() => !!navigator.serviceWorker.controller, null, {timeout: 30000})
  await offline.setOffline(true)
  await offlinePage.reload()
  await offlinePage.locator('#input').waitFor()
  await offline.close()

  assert.deepEqual(errors, [])
  console.log(
    'CSV/TSV conversion, same-origin PDF text/image conversion and offline PWA reload passed',
  )
} finally {
  await browser.close()
  await server?.close()
}
