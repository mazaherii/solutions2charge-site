// Anasayfa manşet kaydırıcısı (canlıda Slider Revolution): 2 slayt, 5 sn, üstten 5 sütun hâlinde iner, altta ilerleme çubuğu, oklar.
// Yerleşim, Revolution'ın ızgara mantığıyla kurulur: genişliğe göre 1340x500 / 1024x450 / 778x400 / 480x600 ızgara seçilir, dar ekranda orantılı küçülür.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SagOk } from './Ikonlar'
import './HeroSlider.css'

const slaytlar = [
  {
    gorsel: '/upl/2023/05/slider-new-1.jpeg',
    satir1: 'Elektrikli Araç Şarjında',
    satir2: 'Geleceği İnşa Ediyoruz!',
    metin: 'Elektrikli araç şarj istasyonları yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.',
    dugme: '/hakkimizda/',
  },
  {
    gorsel: '/upl/2023/05/slider-new-2.jpeg',
    satir1: 'Sürdürülebilir Gelecek için',
    satir2: 'Yenilikçi Enerji Çözümleri',
    metin: 'Sürdürülebilir gelecek için elektrikli araç şarj istasyonları, teknolojileri ve ekipmanlarıyla yenilikçi çözümler geliştiriyoruz.',
    dugme: '/cozumlerimiz/',
  },
]

// [eşik, ızgara genişliği, ızgara yüksekliği, seviye]
const seviyeler = [[1240, 1340, 500, 0], [1024, 1024, 450, 1], [778, 778, 400, 2], [0, 480, 600, 3]]
const SURE = 5000

function olcu(w) {
  const [, gw, gh, s] = seviyeler.find(([e]) => w >= e)
  const oran = Math.min(1, w / gw)
  return { gw, gh, s, oran, h: Math.round(gh * oran) }
}

export default function HeroSlider() {
  const kap = useRef(null)
  const [o, setO] = useState(() => olcu(typeof window === 'undefined' ? 1440 : window.innerWidth))
  const [aktif, setAktif] = useState(0)
  const [onceki, setOnceki] = useState(null)
  const [tur, setTur] = useState(0)

  useEffect(() => {
    const el = kap.current
    const ro = new ResizeObserver(() => setO(olcu(el.clientWidth)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const git = (i) => {
    setOnceki(aktif)
    setAktif((i + slaytlar.length) % slaytlar.length)
    setTur((t) => t + 1)
  }

  useEffect(() => {
    const t = setTimeout(() => git(aktif + 1), SURE)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aktif, tur])

  return (
    <section className={`manset sev-${o.s}`} ref={kap} style={{ height: o.h }}>
      {slaytlar.map((s, i) => (
        <div key={i} className={'manset-slayt' + (i === aktif ? ' aktif' : '') + (i === onceki ? ' onceki' : '')} style={{ zIndex: i === aktif ? 3 : i === onceki ? 2 : 1 }}>
          <div className="manset-zemin" key={i === aktif ? `z${tur}` : 'z'}>
            {[0, 1, 2, 3, 4].map((k) => (
              <div key={k} className="manset-sutun" style={{ left: `${k * 20}%`, animationDelay: `${k * 70}ms` }}>
                <div className="manset-dilim" style={{ left: `${-k * 100}%`, backgroundImage: `url(${s.gorsel})` }} />
              </div>
            ))}
          </div>
          <div className="manset-izgara" style={{ width: o.gw, height: o.gh, transform: `translateX(-50%) scale(${o.oran})` }} key={i === aktif ? `i${tur}` : 'i'}>
            <div className="m-satir1">{s.satir1}</div>
            <div className="m-satir2">{s.satir2}</div>
            <div className="m-metin">{s.metin}</div>
            <Link to={s.dugme} className="m-dugme m-incele">İncele <SagOk /></Link>
            <Link to="/iletisim/" className="m-dugme m-iletisim">İletişime Geçin <SagOk /></Link>
          </div>
        </div>
      ))}
      <button type="button" className="manset-ok sol" aria-label="Önceki" onClick={() => git(aktif - 1)}><SagOk /></button>
      <button type="button" className="manset-ok sag" aria-label="Sonraki" onClick={() => git(aktif + 1)}><SagOk /></button>
      <div className="manset-cubuk" key={`c${tur}`} style={{ animationDuration: `${SURE}ms` }} />
    </section>
  )
}
