// Görününce 0'dan hedefe sayan rakam (canlıdaki pixfort "numbers", 2,5 sn).
import { useEffect, useState } from 'react'
import { useGorundu } from './Belir'

export default function Sayac({ hedef, sure = 2500 }) {
  const [ref, gorundu] = useGorundu(0.3)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!gorundu) return
    let id
    const bas = performance.now()
    const adim = (t) => {
      const o = Math.min(1, (t - bas) / sure)
      setN(Math.round(hedef * (1 - Math.pow(1 - o, 3))))
      if (o < 1) id = requestAnimationFrame(adim)
    }
    id = requestAnimationFrame(adim)
    return () => cancelAnimationFrame(id)
  }, [gorundu, hedef, sure])
  return <span ref={ref}>{n}</span>
}
