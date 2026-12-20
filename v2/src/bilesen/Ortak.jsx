// Ortak parçalar: kaydırınca beliriş, sayaç, sayfa başlığı, bölüm başlığı, iletişim bandı, otomatik video.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { iletisim } from '../../../src/data/site'
import './Ortak.css'

export function useGorundu(esik = 0.15) {
  const ref = useRef(null)
  const [gorundu, setGorundu] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGorundu(true); io.disconnect() } }, { threshold: esik, rootMargin: '0px 0px -40px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [esik])
  return [ref, gorundu]
}

export function Belir({ as: Etiket = 'div', className = '', gecikme = 0, style, children, ...p }) {
  const [ref, g] = useGorundu()
  return (
    <Etiket ref={ref} className={`belir ${g ? 'gorundu' : ''} ${className}`} style={{ transitionDelay: `${gecikme}ms`, ...style }} {...p}>
      {children}
    </Etiket>
  )
}

export function Sayac({ hedef, sure = 1600, yil }) {
  const [ref, g] = useGorundu(0.4)
  const [n, setN] = useState(yil ? hedef : 0)
  useEffect(() => {
    if (!g || yil) return
    let r
    const bas = performance.now()
    const adim = (t) => {
      const o = Math.min(1, (t - bas) / sure)
      setN(Math.round(hedef * (1 - Math.pow(1 - o, 3))))
      if (o < 1) r = requestAnimationFrame(adim)
    }
    r = requestAnimationFrame(adim)
    return () => cancelAnimationFrame(r)
  }, [g, hedef, sure, yil])
  return <span ref={ref}>{yil ? n : n.toLocaleString('tr-TR')}</span>
}

export function BolumBaslik({ etiket, baslik, aciklama, acik, sag, orta, className = '' }) {
  return (
    <div className={`baslik-satir ${className}`}>
      <Belir>
        {etiket && <div className={`ust-etiket ${acik ? 'acik' : ''}`}>{etiket}</div>}
        <h2 className={`b-baslik ${orta ? 'orta' : ''}`}>{baslik}</h2>
        {aciklama && <p className="b-aciklama">{aciklama}</p>}
      </Belir>
      {sag && <Belir gecikme={120}>{sag}</Belir>}
    </div>
  )
}

// İç sayfa başlığı: yuvarlak köşeli koyu fotoğraf şeridi; solda altta başlık, sağda kısa açıklama.
export function SayfaUst({ iz, baslik, aciklama, foto, children }) {
  return (
    <section className="sayfa-ust">
      <div className="kap">
        <div className="su-kutu">
          {foto && <img className="su-foto" src={foto} alt="" fetchPriority="high" />}
          <div className="su-ortu" />
          <nav className="su-iz" aria-label="Konum">
            <Link to="/">Anasayfa</Link>
            {iz.map((x) => x.yol
              ? <span key={x.ad}><span className="su-ayrac">/</span><Link to={x.yol}>{x.ad}</Link></span>
              : <span key={x.ad}><span className="su-ayrac">/</span><span aria-current="page">{x.ad}</span></span>)}
          </nav>
          <div className="su-alt">
            <h1 className="su-baslik">{baslik}</h1>
            {aciklama && <p className="su-aciklama">{aciklama}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}

// Sayfa sonlarındaki teklif bloğu: solda başlık ve süreç çizgisi, sağda iletişim.
export function IletisimBandi({ baslik = 'Anahtar teslim çözüm ortağınız', metin = 'Yeni nesil enerji çözümlerimiz için şimdi bizimle iletişime geçin.' }) {
  return (
    <section className="bant-bolum">
      <div className="kap">
        <Belir className="bant">
          <div className="bant-sol">
            <h2 className="bant-baslik">{baslik}</h2>
            <div className="bant-cizgi">
              <span className="bant-adim"><i />Keşif</span>
              <span className="bant-ok" />
              <span className="bant-adim"><i />Kurulum</span>
              <span className="bant-ok" />
              <span className="bant-adim"><i />Bakım</span>
            </div>
          </div>
          <div className="bant-sag">
            <span className="bant-ikon"><MapPin /></span>
            <p>{metin}</p>
            <div className="bant-dugmeler">
              <Link to="/iletisim/" className="dugme ana">Teklif alın <ArrowRight /></Link>
              <a href={iletisim.telefonHref} className="dugme cizgili"><Phone /> {iletisim.telefon}</a>
            </div>
          </div>
        </Belir>
      </div>
    </section>
  )
}

// Görününce sessiz ve döngülü oynayan video; görünmeden indirilmez.
export function OtoVideo({ src, className = '', style, poster }) {
  const v = useRef(null)
  const [ref, g] = useGorundu(0.05)
  useEffect(() => { if (g && v.current) v.current.play().catch(() => {}) }, [g])
  return (
    <div ref={ref} className={`oto-video ${className}`} style={style}>
      <video ref={v} src={g ? src : undefined} poster={poster} muted loop playsInline autoPlay preload="none" />
    </div>
  )
}
