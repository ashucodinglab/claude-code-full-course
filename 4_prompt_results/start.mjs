// Shows the four results in your browser: node start.mjs
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const folder = dirname(fileURLToPath(import.meta.url))
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' }

const server = createServer(async (request, response) => {
  let path = normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname)).replaceAll('\\', '/')
  if (path.endsWith('/')) path += 'index.html'
  try {
    const file = await readFile(join(folder, path))
    response.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(file)
  } catch {
    response.writeHead(404).end('Not found')
  }
})
server.on('error', () => console.error('Port 5500 is busy. Close the other program and try again.'))
server.listen(5500, '127.0.0.1', () => console.log('Open http://localhost:5500 in your browser. Stop with Ctrl + C.'))
