// Yerel önizleme sunucusu: dist'i /s2c2/ altında (tek sayfa geri dönüşüyle), ../public/upl'i /s2c/upl/ altında sunar.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
const kok = path.dirname(new URL(import.meta.url).pathname)
const dist = path.join(kok, process.env.CIKTI || 'dist')
const upl = path.join(kok, '..', 'public', 'upl')
const tur = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.pdf': 'application/pdf' }
http.createServer((q, s) => {
  const yol = decodeURIComponent(q.url.split('?')[0])
  let dosya
  if (yol.startsWith('/s2c/upl/')) dosya = path.join(upl, yol.slice(9))
  else if (yol.startsWith('/s2c2/')) {
    dosya = path.join(dist, yol.slice(6))
    if (!fs.existsSync(dosya) || fs.statSync(dosya).isDirectory()) dosya = path.join(dist, 'index.html')
  } else { s.writeHead(302, { Location: '/s2c2/' }); return s.end() }
  if (!fs.existsSync(dosya)) { s.writeHead(404); return s.end() }
  s.writeHead(200, { 'Content-Type': tur[path.extname(dosya)] || 'application/octet-stream' })
  fs.createReadStream(dosya).pipe(s)
}).listen(4180, '127.0.0.1')
