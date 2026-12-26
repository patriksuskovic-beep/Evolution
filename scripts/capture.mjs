// Capture desktop and mobile screenshots of the running TIDEBORN preview.
// Exit codes: 0 success, 75 temporary navigation/browser infrastructure failure,
// 1 script or rendering defect.
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const home = process.env.HOME || ''
const runtimeRoot = process.env.OMGITHUB_PLAYWRIGHT_ROOT || join(home, '.local/share/omgithub-playwright')
const outputDir = process.env.CAPTURE_DIR || ''
const rawUrl = process.env.CAPTURE_URL || ''

class CaptureError extends Error {
  constructor(message, exitCode) {
    super(message)
    this.exitCode = exitCode
  }
}
const transient = (message) => new CaptureError(message, 75)
const defect = (message) => new CaptureError(message, 1)

function stepTiming(label, startedAt) {
  console.error(`[timing] capture ${label}: ${Math.round(performance.now() - startedAt)} ms`)
}
async function timed(label, fn) {
  const startedAt = performance.now()
  try {
    return await fn()
  } finally {
    stepTiming(label, startedAt)
  }
}

function isInside(parent, child) {
  const rel = relative(parent, child)
  return rel === '' || (!rel.startsWith('..') && !rel.startsWith(sep) && rel !== '..')
}

function validateInputs() {
  if (!rawUrl) throw defect('CAPTURE_URL is required.')
  if (!outputDir) throw defect('CAPTURE_DIR is required.')
  let parsed
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw defect(`CAPTURE_URL is not a valid URL: ${rawUrl}`)
  }
  if (!/^https?:$/.test(parsed.protocol)) throw defect(`CAPTURE_URL must use http or https: ${rawUrl}`)
  const resolvedOutput = resolve(outputDir)
  if (isInside(projectDir, resolvedOutput)) {
    throw defect(`CAPTURE_DIR must be outside the project source tree: ${resolvedOutput}`)
  }
  return { parsed, outputDir: resolvedOutput }
}

function loadPlaywright() {
  const anchor = join(runtimeRoot, 'package.json')
  if (!existsSync(join(runtimeRoot, 'node_modules', 'playwright'))) {
    throw transient(`Playwright runtime not found at ${runtimeRoot}`)
  }
  const require = createRequire(anchor)
  let playwright
  try {
    playwright = require('playwright')
  } catch (error) {
    throw transient(`Unable to load Playwright: ${error.message}`)
  }
  return { playwright, require }
}

function findChromiumExecutable() {
  const cacheRoot = join(home, '.cache/ms-playwright')
  try {
    const dirs = readdirSync(cacheRoot)
      .filter((name) => /^chromium-\d+$/.test(name))
      .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]))
    for (const dir of dirs) {
      for (const candidate of [
        join(cacheRoot, dir, 'chrome-linux64', 'chrome'),
        join(cacheRoot, dir, 'chrome-linux', 'chrome'),
      ]) {
        if (existsSync(candidate)) return candidate
      }
    }
  } catch { /* cache missing */ }
  for (const candidate of ['/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome']) {
    if (existsSync(candidate)) return candidate
  }
  return ''
}

function loadLaunchOptions() {
  const configPath = join(runtimeRoot, process.platform === 'darwin' ? 'metal.json' : 'linux.json')
  let options = {}
  try {
    const config = JSON.parse(readFileSync(configPath, 'utf8'))
    options = { ...(config.browser?.launchOptions || {}) }
  } catch { /* use defaults below */ }
  if (process.platform === 'linux' && !process.env.DISPLAY) {
    try {
      const display = readFileSync(join(runtimeRoot, 'display'), 'utf8').trim()
      if (display) process.env.DISPLAY = `:${display.replace(/^:/, '')}`
    } catch { /* leave unset */ }
  }
  if (!options.executablePath || !existsSync(options.executablePath)) {
    const fallback = findChromiumExecutable()
    if (fallback) options.executablePath = fallback
  }
  return { ...options, timeout: 30000 }
}

let browser = null
let exitCode = 0

try {
  const { parsed, outputDir: outDir } = validateInputs()
  const pageOrigin = parsed.origin
  const { playwright, require: runtimeRequire } = loadPlaywright()
  const { chromium } = playwright

  // Optional runtime instrumentation: queues WIP screenshots as worker evidence.
  try {
    process.env.OMGITHUB_CAPTURE_WEB_DIR ||= process.env.OPENCODE_WEB_DIR || ''
    if (process.env.OMGITHUB_CAPTURE_WEB_DIR) {
      const instrument = runtimeRequire(join(runtimeRoot, 'wip-screenshots.cjs')).instrument
      if (typeof instrument === 'function') instrument({ chromium }, process.env)
    }
  } catch { /* evidence queueing is optional */ }

  await timed('prepare output directory', async () => {
    try {
      mkdirSync(outDir, { recursive: true })
    } catch (error) {
      throw defect(`Unable to create CAPTURE_DIR ${outDir}: ${error.message}`)
    }
  })

  const launchOptions = loadLaunchOptions()
  browser = await timed('browser launch', async () => {
    try {
      return await chromium.launch(launchOptions)
    } catch (error) {
      throw transient(`Browser launch failed: ${error.message}`)
    }
  })

  const viewports = [
    ['desktop', 1440, 900],
    ['mobile', 390, 844],
  ]
  const transientFailures = []
  const renderingFailures = []
  const startSelector = process.env.CAPTURE_START_SELECTOR || '#start-button'
  const autoStart = process.env.CAPTURE_AUTO_START !== 'false'
  const readyTimeout = 20000
  const navTimeout = 45000

  for (const [name, width, height] of viewports) {
    let page = null
    let context = null
    try {
      context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: name === 'mobile',
        hasTouch: name === 'mobile',
      })
      page = await context.newPage()
      page.setDefaultTimeout(30000)
      const pageErrors = []
      page.on('pageerror', (error) => {
        const message = error?.message || String(error)
        pageErrors.push(message)
        console.error(`[capture:${name}] pageerror: ${message}`)
      })
      page.on('response', (response) => {
        if (response.status() < 400) return
        let origin = ''
        try { origin = new URL(response.url()).origin } catch { /* ignore */ }
        if (origin !== pageOrigin) return
        const info = `HTTP ${response.status()} ${response.url()}`
        if ([408, 429, 500, 502, 503, 504].includes(response.status())) transientFailures.push(`${name}: ${info}`)
        else renderingFailures.push(`${name}: ${info}`)
        console.error(`[capture:${name}] ${info}`)
      })
      page.on('requestfailed', (request) => {
        let origin = ''
        try { origin = new URL(request.url()).origin } catch { /* ignore */ }
        if (origin !== pageOrigin) return
        const failure = request.failure()?.errorText || 'request failed'
        // Navigation/network failures are handled by goto below; ignore aborted asset hints.
        console.error(`[capture:${name}] request failed: ${request.url()} (${failure})`)
      })

      const response = await timed(`goto ${name}`, async () => {
        try {
          return await page.goto(rawUrl, { waitUntil: 'domcontentloaded', timeout: navTimeout })
        } catch (error) {
          const message = error?.message || String(error)
          if (/Invalid URL|ERR_INVALID_URL/i.test(message)) throw defect(`Invalid CAPTURE_URL: ${message}`)
          throw transient(`Navigation to ${rawUrl} failed: ${message}`)
        }
      })
      if (!response) throw transient(`No HTTP response from ${rawUrl}`)
      if (!response.ok()) {
        const status = response.status()
        if ([408, 429, 500, 502, 503, 504].includes(status)) throw transient(`Preview returned HTTP ${status}`)
        throw defect(`Preview returned HTTP ${status}`)
      }

      await timed(`wait for rendered app ${name}`, async () => {
        try { await page.waitForLoadState('load', { timeout: navTimeout }) } catch (error) {
          throw transient(`Page load did not finish: ${error.message}`)
        }
        try {
          await page.locator('#title-screen').waitFor({ state: 'visible', timeout: readyTimeout })
          await page.locator('#game-canvas').waitFor({ state: 'visible', timeout: readyTimeout })
        } catch (error) {
          throw defect(`App shell did not render: ${error.message}`)
        }
        try {
          await page.evaluate(async () => {
            if (document.fonts?.ready) await document.fonts.ready
            await new Promise((resolveFrame) => requestAnimationFrame(() => requestAnimationFrame(resolveFrame)))
          })
        } catch (error) {
          throw defect(`App rendering stalled: ${error.message}`)
        }
        const canvasSize = await page.evaluate(() => {
          const canvas = document.querySelector('#game-canvas')
          return canvas ? { width: canvas.width, height: canvas.height, w: canvas.clientWidth, h: canvas.clientHeight } : null
        })
        if (!canvasSize || canvasSize.width <= 0 || canvasSize.height <= 0 || canvasSize.w <= 0 || canvasSize.h <= 0) {
          throw defect(`Game canvas was not sized for rendering: ${JSON.stringify(canvasSize)}`)
        }
      })

      if (autoStart) {
        await timed(`start game ${name}`, async () => {
          try {
            await page.locator(startSelector).click({ timeout: 10000 })
            await page.locator('#hud').waitFor({ state: 'visible', timeout: readyTimeout })
          } catch (error) {
            throw defect(`Could not start the game via ${startSelector}: ${error.message}`)
          }
          await page.waitForTimeout(1400)
        })
      } else {
        await page.waitForTimeout(600)
      }

      const shotPath = join(outDir, `final-${name}.png`)
      const bytes = await timed(`screenshot ${name}`, async () => {
        try {
          return await page.screenshot({ path: shotPath, type: 'png', fullPage: false, timeout: 30000 })
        } catch (error) {
          const message = error?.message || String(error)
          if (error?.name === 'TimeoutError' || /Target closed|browser has been closed|disconnected/i.test(message)) {
            throw transient(`Screenshot failed for ${name}: ${message}`)
          }
          throw defect(`Screenshot failed for ${name}: ${message}`)
        }
      })
      if (!bytes || bytes.length < 10000) {
        renderingFailures.push(`${name}: screenshot is suspiciously small (${bytes?.length || 0} bytes)`)
      } else {
        try {
          const size = statSync(shotPath).size
          console.log(`Captured ${name} ${width}x${height} -> ${shotPath} (${size} bytes)`)
        } catch {
          renderingFailures.push(`${name}: screenshot file was not written at ${shotPath}`)
        }
      }
      if (pageErrors.length) {
        renderingFailures.push(`${name}: page errors: ${pageErrors.join(' | ')}`)
      }
    } catch (error) {
      if (error instanceof CaptureError) {
        if (error.exitCode === 75) transientFailures.push(`${name}: ${error.message}`)
        else renderingFailures.push(`${name}: ${error.message}`)
        console.error(`[capture:${name}] ${error.message}`)
      } else {
        renderingFailures.push(`${name}: unexpected capture error: ${error?.message || error}`)
        console.error(error)
      }
    } finally {
      if (page) {
        await timed(`close page ${name}`, async () => {
          try { await page.close() } catch { /* ignore */ }
        })
      }
      if (context) {
        try { await context.close() } catch { /* ignore */ }
      }
    }
  }

  if (transientFailures.length) throw transient(transientFailures.join('; '))
  if (renderingFailures.length) throw defect(renderingFailures.join('; '))
} catch (error) {
  if (error instanceof CaptureError) {
    console.error(`[capture] ${error.message}`)
    exitCode = error.exitCode
  } else {
    console.error(error)
    exitCode = 1
  }
} finally {
  if (browser) {
    await timed('browser close', async () => {
      try {
        await browser.close()
      } catch (error) {
        console.error(`[capture] browser close failed: ${error.message}`)
        if (!exitCode) exitCode = 75
      }
    })
  }
}

process.exit(exitCode)
