// Minimal static file server for the built Vite bundle.
// Listens on PORT (default 3000) and stays in the foreground.
import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectDir = resolve(fileURLToPath(new URL('..', import.meta.url)))
const root = resolve(process.argv[2] || join(projectDir, 'dist'))
const port = Number(process.env.PORT || 3000)
const host = process.env.HOST || '0.0.0.0'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
}

const indexPath = join(root, 'index.html')
if (!existsSync(indexPath)) {
  console.error(`[serve] missing built entry point: ${indexPath}`)
  process.exit(1)
}

function resolveFile(pathname) {
  const candidate = resolve(root, '.' + pathname)
  if (candidate !== root && !candidate.startsWith(root + sep)) return null
  let stat = null
  try { stat = statSync(candidate) } catch { /* not found */ }
  if (stat && stat.isDirectory()) {
    const index = join(candidate, 'index.html')
    try { const s = statSync(index); if (s.isFile()) return { file: index, stat: s } } catch { /* no index */ }
    return null
  }
  if (stat && stat.isFile()) return { file: candidate, stat }
  // Single-page app fallback for extensionless routes.
  if (!extname(pathname)) {
    try { const s = statSync(indexPath); if (s.isFile()) return { file: indexPath, stat: s } } catch { /* ignore */ }
  }
  return null
}

const server = createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Method Not Allowed')
      return
    }
    let pathname = '/'
    try {
      pathname = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname)
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Bad Request')
      return
    }
    const found = resolveFile(pathname)
    if (!found) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' })
      res.end('Not Found')
      return
    }
    const type = MIME[extname(found.file).toLowerCase()] || 'application/octet-stream'
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': found.stat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    const stream = createReadStream(found.file)
    stream.on('error', (error) => {
      console.error(`[serve] read error for ${found.file}: ${error.message}`)
      res.destroy()
    })
    stream.pipe(res)
  } catch (error) {
    console.error(`[serve] request error: ${error.message}`)
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Internal Server Error')
  }
})

server.on('error', (error) => {
  console.error(`[serve] failed to listen on ${host}:${port}: ${error.message}`)
  process.exit(1)
})

server.listen(port, host, () => {
  console.log(`[serve] serving ${root} on http://${host}:${port}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0))
    setTimeout(() => process.exit(0), 1000).unref()
  })
}
