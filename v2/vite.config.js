// s2c2: Solutions to Charge v2 tasarımı. Kök sürümle aynı içerik verisini (../src/data) kullanır.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const kok = fileURLToPath(new URL('.', import.meta.url))
// TABAN: yayın klasörü (önizleme /s2c2/). UPL: ürün görsellerinin ve videolarının yayındaki yeri.
// Ürün medyası (149 MB) faynart.com/s2c altında zaten yayında; v2 aynı dosyaları oradan kullanır, ikinci kopya yüklenmez.
const taban = process.env.TABAN || '/'
const upl = process.env.UPL || '/upl/'

const medyaYolu = () => ({
  name: 'medya-yolu',
  apply: 'build',
  generateBundle(_, paket) {
    if (upl === '/upl/') return
    for (const d of Object.values(paket)) {
      const degistir = (m) => m.replace(/(["'(`])\/upl\//g, `$1${upl}`)
      if (d.type === 'chunk') d.code = degistir(d.code)
      else if (typeof d.source === 'string') d.source = degistir(d.source)
    }
  },
})

export default defineConfig({
  root: kok,
  base: taban,
  publicDir: 'public',
  plugins: [react(), medyaYolu()],
  build: { outDir: process.env.CIKTI || 'dist', emptyOutDir: true },
})
