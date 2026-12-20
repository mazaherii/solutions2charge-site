import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// TABAN: sitenin yayınlandığı klasör. Varsayılan kök ('/'); önizleme için ör. TABAN=/s2c/ npm run build.
const taban = process.env.TABAN || '/'

// Kaynakta görseller kökten (/upl/...) yazılı; alt klasörde yayında bu yollar tabanla başlar.
const gorselYolu = () => ({
  name: 'gorsel-yolu',
  apply: 'build',
  generateBundle(_, paket) {
    if (taban === '/') return
    const yeni = taban + 'upl/'
    for (const dosya of Object.values(paket)) {
      const degistir = (m) => m.replace(/(["'(`])\/upl\//g, `$1${yeni}`)
      if (dosya.type === 'chunk') dosya.code = degistir(dosya.code)
      else if (typeof dosya.source === 'string') dosya.source = degistir(dosya.source)
    }
  },
})

export default defineConfig({
  plugins: [react(), gorselYolu()],
  base: taban,
})
