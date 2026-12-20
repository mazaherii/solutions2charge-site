// Kaydırınca görünür olunca "gorundu" sınıfı ekleyen yardımcı (canlıdaki animate-in / fade-in-up karşılığı).
import { useEffect, useRef, useState } from 'react'

export function useGorundu(esik = 0.15) {
  const ref = useRef(null)
  const [gorundu, setGorundu] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || gorundu) return
    const io = new IntersectionObserver(([g]) => { if (g.isIntersecting) { setGorundu(true); io.disconnect() } }, { threshold: esik })
    io.observe(el)
    return () => io.disconnect()
  }, [gorundu, esik])
  return [ref, gorundu]
}

export function Belir({ as: Etiket = 'div', className = '', gecikme = 0, style, children, ...rest }) {
  const [ref, g] = useGorundu()
  return (
    <Etiket ref={ref} className={`belir ${g ? 'gorundu' : ''} ${className}`} style={{ transitionDelay: `${gecikme}ms`, ...style }} {...rest}>
      {children}
    </Etiket>
  )
}

/* Kelime kelime aşağıdan kayarak gelen başlık (pixfort "sliding text"). */
export function KayanBaslik({ as: Etiket = 'h4', metin, className = '' }) {
  const [ref, g] = useGorundu(0.3)
  const kelimeler = metin.split(' ')
  return (
    <Etiket ref={ref} className={`kayan ${g ? 'gorundu' : ''} ${className}`}>
      {kelimeler.map((k, i) => (
        <span key={i}><span className="kayan-kap"><span className="kayan-k" style={{ transitionDelay: `${i * 150}ms` }}>{k}</span></span>{i < kelimeler.length - 1 ? ' ' : ''}</span>
      ))}
    </Etiket>
  )
}
