// Sayfalarda tekrar eden küçük parçalar: "Detaylı Bilgi" bağlantısı, görsel kutu, otomatik oynayan video, sayfa başlığı.
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { DaireOk } from './Ikonlar'
import { useGorundu } from './Belir'

export function DetayliBilgi({ to, children = 'Detaylı Bilgi' }) {
  const ic = <>{children} <DaireOk /></>
  return /^https?:/.test(to) ? <a href={to} className="ok-baglanti">{ic}</a> : <Link to={to} className="ok-baglanti">{ic}</Link>
}

/* pixfort "photo box": yuvarlak köşeli görsel, üzerine gelince hafif büyür. */
export function GorselKutu({ src, alt = '', yukseklik = 370, className = '' }) {
  return (
    <div className={`gorsel-kutu ${className}`} style={{ '--gk-h': `${yukseklik}px` }}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

/* Görününce sessiz ve döngülü oynayan video (pixfort "auto video"). */
export function OtoVideo({ src, poster, className = '' }) {
  const v = useRef(null)
  const [ref, gorundu] = useGorundu(0.2)
  useEffect(() => {
    const el = v.current
    if (!el) return
    if (gorundu) el.play().catch(() => {})
  }, [gorundu])
  return (
    <div ref={ref} className={className}>
      <video ref={v} src={gorundu ? src : undefined} poster={poster} muted loop playsInline preload="none" width="100%" />
    </div>
  )
}

/* İç sayfaların koyu fotoğraflı başlık şeridi (Çözümlerimiz, Biz Kimiz, Referanslar). */
export function SayfaBasligi({ gorsel, ince, kalin, ortu = 0.74, karisim = 'luminosity' }) {
  return (
    <section className="sayfa-basligi" style={{ backgroundImage: `url(${gorsel})` }}>
      <div className="sb-ortu" style={{ opacity: ortu, mixBlendMode: karisim }} />
      <h2 className="sb-baslik t-h2"><span className="sb-ince">{ince}</span> <span className="sb-kalin">{kalin}</span></h2>
    </section>
  )
}
