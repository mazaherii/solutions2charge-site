// XCharge ürün sayfası şablonu: src/data/urunler.js'teki bölüm listesini canlıdaki düzenle sırayla çizer.
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { urunSayfalari } from '../data/urunler'
import { ikon } from '../data/urunIkon'
import { useGorundu } from '../components/Belir'
import { AciSag } from '../components/Ikonlar'
import './UrunSayfa.css'

/* Görününce sessiz, döngülü oynayan video; görünmeden indirilmez. */
function Vid({ src, className = '', style }) {
  const v = useRef(null)
  const [ref, gorundu] = useGorundu(0.05)
  useEffect(() => { if (gorundu && v.current) v.current.play().catch(() => {}) }, [gorundu])
  return (
    <div ref={ref} className={`u-vid ${className}`} style={style}>
      <video ref={v} src={gorundu ? src : undefined} muted loop playsInline autoPlay preload="none" />
    </div>
  )
}

const Svg = ({ id }) => <span className="u-svg" dangerouslySetInnerHTML={{ __html: ikon[id] || '' }} />

const Satirli = ({ t }) => t.split('\n').map((s, i, a) => <span key={i}>{s}{i < a.length - 1 && <br />}</span>)

function Ust({ b }) {
  return (
    <section className={`u-ust ${b.zemin === 'mavi' ? 'mavi' : ''}`}>
      <div className="kap u-ust-ic">
        <div className="u-ust-sol">
          <h1 className="u-ust-baslik">
            {b.satirlar.map((s, i) => (
              <span key={i} className={`${s.kalin ? 'kalin' : 'ince'} ${s.kucuk ? 'kucuk' : ''} ${s.ayni ? 'ayni' : ''}`}>{s.t}{s.ayni ? ' ' : ''}</span>
            ))}
          </h1>
          <p className="u-ust-aciklama">{b.aciklama}</p>
          {b.odulBuyuk && <img className="u-odul-buyuk" src={b.odulBuyuk} alt="" width="294" height="229" />}
          {b.ikonlar && (
            <div className={`u-ikonlar e-${b.etiket}`}>
              {b.ikonlar.map((k) => (
                <div key={k.id} className="u-ikon">
                  <Svg id={k.id} />
                  <span className="u-ikon-deger">{k.deger}</span>
                  <p className="u-ikon-etiket">{k.etiket}</p>
                </div>
              ))}
              {b.odul && <div className="u-ikon"><img src={b.odul} alt="" width="150" height="102" /></div>}
            </div>
          )}
        </div>
        <div className="u-ust-sag">
          {b.video ? <Vid src={b.video} className="u-ust-video" /> : <img className="u-ust-gorsel" src={b.gorsel} alt="Intro" width="600" height="547" />}
        </div>
      </div>
    </section>
  )
}

function Pdf({ b }) {
  return (
    <div className="u-pdf">
      <a href={b.href} target={b.href === '#' ? undefined : '_blank'} rel="noreferrer">
        <svg viewBox="0 0 384 512" width="12" height="16" aria-hidden="true"><path fill="currentColor" d="M181.9 256.1c-5-16-4.9-46.9-2-46.9 8.4 0 7.6 36.9 2 46.9zm-1.7 47.2c-7.7 20.2-17.3 43.3-28.4 62.7 18.3-7 39-17.2 62.9-21.9-12.7-9.6-24.9-23.4-34.5-40.8zM86.1 428.1c0 .8 13.2-5.4 34.9-40.2-6.7 6.3-29.1 24.5-34.9 40.2zM248 160h136v328c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V24C0 10.7 10.7 0 24 0h200v136c0 13.2 10.8 24 24 24zm-8 171.8c-20-12.2-33.3-29-42.7-53.8 4.5-18.5 11.6-46.6 6.2-64.2-4.7-29.4-42.4-26.5-47.8-6.8-5 18.3-.4 44.1 8.1 77-11.6 27.6-28.7 64.6-40.8 85.8-.1 0-.1.1-.2.1-27.1 13.9-73.6 44.5-54.5 68 5.6 6.9 16 10 21.5 10 17.9 0 35.7-18 61.1-61.8 25.8-8.5 54.1-19.1 79-23.2 21.7 11.8 47.1 19.5 64 19.5 29.2 0 31.2-32 19.7-43.4-13.9-13.6-54.3-9.7-73.6-7.2zM377 105L279 7c-4.5-4.5-10.6-7-17-7h-6v128h128v-6.1c0-6.3-2.5-12.4-7-16.9zm-74.1 255.3c4.1-2.7-2.5-11.9-42.8-9 37.1 15.8 42.8 9 42.8 9z" /></svg>
        <span>PDF</span>
      </a>
    </div>
  )
}

function Giris({ b }) {
  return (
    <section className={`u-giris ${b.genis ? 'genis' : ''}`} style={{ paddingTop: b.ust ?? 50, paddingBottom: b.alt ?? 0 }}>
      <div className="kap">
        <h4 className="u-h4 t-h4">{b.h4}</h4>
        {b.p && <p className={b.dar ? 'dar' : ''}><Satirli t={b.p} /></p>}
      </div>
    </section>
  )
}

const VideoBlok = ({ b }) => (
  <section className="u-video-blok"><div className="kap"><Vid src={b.src} className="u-genis-video" style={{ aspectRatio: b.oran }} /></div></section>
)

function Kartlar({ b }) {
  return (
    <section className={`u-kartlar ${b.kucuk ? 'kucuk' : ''}`} style={{ paddingTop: b.pad?.[0], paddingBottom: b.pad?.[1] }}>
      <div className="kap u-kartlar-ic">
        {b.kartlar.map((k) => (
          <div key={k.h3} className="u-kart">
            {k.video ? <Vid src={k.video} className="u-kart-medya" /> : <img className="u-kart-medya" src={k.img} alt="" loading="lazy" />}
            <div className={`u-ortu-metin ${k.beyaz ? 'beyaz' : ''}`} style={{ top: `${(k.ust / 600) * 100}%` }}>
              <h3>{k.h3}</h3>
              <p>{k.p}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Bant({ b }) {
  return (
    <section className="u-bant" style={{ paddingTop: b.pad?.[0] ?? 10, paddingBottom: b.pad?.[1] ?? 50 }}>
      <div className="kap">
        <div className="u-bant-ic">
          <Vid src={b.video} className="u-genis-video" style={{ aspectRatio: '1220 / 686' }} />
          <div className={`u-ortu-metin ${b.beyaz ? 'beyaz' : ''} ${b.orta ? '' : 'sol'}`} style={{ top: `${(b.ust / 686) * 100}%`, left: b.orta ? 60 : b.sol }}>
            <h3>{b.h3}</h3>
            <p style={{ color: b.pRenk }}>{b.p}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function AcikKartlar({ b }) {
  return (
    <section className="u-acik">
      <div className="kap u-acik-ic">
        {b.kartlar.map((k) => (
          <div key={k.h3} className="u-acik-kart" style={{ flexGrow: k.genislik }}>
            <h3>{k.h3}</h3>
            <p><Satirli t={k.p} /></p>
            <img src={k.img} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}

function GorselBant({ b }) {
  return (
    <section className="u-gbant">
      <div className="kap">
        <div className="u-gbant-ic">
          <img src={b.img} alt="" loading="lazy" width="1240" height="620" />
          <div className="u-gbant-metin"><h3>{b.h3}</h3><p>{b.p}</p></div>
        </div>
      </div>
    </section>
  )
}

function Ideal({ b }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (b.resimler.length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % b.resimler.length), 5000)
    return () => clearInterval(t)
  }, [b.resimler.length])
  return (
    <section className="u-ideal" style={{ marginBottom: b.altBosluk }}>
      <div className="kap u-ideal-ic">
        {b.resimler.map((r, k) => <div key={r} className={`u-ideal-zemin ${k === i ? 'aktif' : ''}`} style={{ backgroundImage: `url(${r})` }} />)}
        <h2 className="t-h2">{b.baslik}</h2>
        <div className="u-ideal-ikonlar">
          {b.ikonlar.map((k) => <div key={k.id} className="u-ideal-ikon"><Svg id={k.id} /><span>{k.ad}</span></div>)}
        </div>
      </div>
    </section>
  )
}

function Yan({ b }) {
  return (
    <section className="u-yan">
      <div className="kap u-yan-ic">
        <div className="u-yan-sol"><Vid src={b.video} className="u-yan-video" /></div>
        <div className="u-yan-sag"><h4 className="u-h4 t-h4">{b.h4}</h4><p>{b.p}</p></div>
      </div>
    </section>
  )
}

function Sekmeler({ b }) {
  const [i, setI] = useState(0)
  const s = b.sekmeler[i]
  return (
    <section className="u-sekme">
      <div className="kap">
        <div className="u-sekme-ic">
          <div className="u-sekme-sol">
            <h4>{b.baslik}</h4>
            <div className="u-sekme-dugmeler" role="tablist">
              {b.sekmeler.map((x, k) => (
                <button key={x.ad} type="button" role="tab" aria-selected={k === i} className={k === i ? 'aktif' : ''} onClick={() => setI(k)}>{x.ad}</button>
              ))}
            </div>
          </div>
          <div className="u-sekme-sag">
            <Vid key={s.video} src={s.video} className="u-sekme-video" />
            <p>{s.metin}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Hucre({ x, ortali }) {
  if (x.k !== undefined) return (
    <div className="u-oz">
      <h6>{x.k}</h6>
      {x.v && <div className="u-oz-deger"><Satirli t={x.v} /></div>}
    </div>
  )
  if (x.img) return <div className={`u-oz-img ${ortali ? 'orta' : ''}`}><img src={x.img} alt="" loading="lazy" /></div>
  if (x.h) return <OzBaslik x={x} />
  return null
}

function OzBaslik({ x }) {
  const Etiket = x.h
  return <div className={`u-oz-baslik ${x.h} ${x.cizgi || ''}`} style={{ paddingTop: x.ust }}><Etiket>{x.t}</Etiket></div>
}

function Ozellik({ b, son }) {
  return (
    <section className={`u-ozellik ${b.duz ? 'duz' : ''} ${b.ortali ? 'ortali' : ''} ${b.egim ? 'egimli' : ''}`}>
      <div className="u-ozellik-kap">
        {b.veri.map((x, k) => {
          if (x.img) return <div key={k} className={`u-oz-resim ${b.ortali ? 'orta' : ''}`} style={{ marginLeft: b.resimSol }}><img src={x.img} alt="" loading="lazy" /></div>
          if (x.h) return <OzBaslik key={k} x={x} />
          if (x.ayrac) return <div key={k} className={`u-ayrac ${x.ayrac}`} />
          if (x.satir) return (
            <div key={k} className="u-oz-satir" style={{ gridTemplateColumns: `repeat(${x.satir.length}, 1fr)` }}>
              {x.satir.map((col, c) => <div key={c} className="u-oz-sutun">{col.map((h, j) => <Hucre key={j} x={h} ortali={b.ortali} />)}</div>)}
            </div>
          )
          return null
        })}
      </div>
      {b.egim && son && (
        <svg className="u-egim" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,94 L1000,0 V100 H0 Z" fill="#fff" /></svg>
      )}
    </section>
  )
}

function Teknik({ b }) {
  return (
    <section className="u-teknik">
      <div className="kap u-teknik-ic">
        <div className="u-teknik-sol">
          <h4 className="u-h4 t-h4">{b.h4}</h4>
          <p className="u-teknik-p">{b.p}</p>
          <ul>
            {b.liste.map((l) => (
              <li key={l}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {l}
              </li>
            ))}
          </ul>
        </div>
        <div className="u-teknik-sag"><img src={b.gorsel} alt="" loading="lazy" /></div>
      </div>
    </section>
  )
}

function Diger({ b }) {
  return (
    <section className="u-diger">
      <div className="kap">
        <h3 className="u-diger-baslik">{b.baslik || 'Diğer ürünler'}</h3>
        <div className="u-diger-kartlar">
          {b.urunler.map((u) => (
            <Link key={u.yol} to={u.yol} className="u-diger-kart">
              <img src={u.img} alt={u.ad} loading="lazy" width="247" height="247" />
              <h6>{u.ad} <AciSag /></h6>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Kurulum({ b }) {
  return (
    <section className="u-kurulum">
      <div className="kap u-kurulum-ic">
        <div className="u-kurulum-sol" style={{ backgroundImage: `url(${b.sol.zemin})` }}>
          <Vid src={b.sol.video} className="u-kurulum-video" />
          <div className="u-ortu-metin sol" style={{ top: 72, left: 50 }}><h3>{b.sol.h3}</h3><p>{b.sol.p}</p></div>
        </div>
        <div className="u-kurulum-sag" style={{ backgroundImage: `url(${b.sag.zemin})` }}>
          <div className="u-ortu-metin sol beyaz u-alt"><h3>{b.sag.h3}</h3><p>{b.sag.p}</p></div>
        </div>
      </div>
    </section>
  )
}

const BILESEN = { ust: Ust, pdf: Pdf, giris: Giris, video: VideoBlok, kartlar: Kartlar, bant: Bant, acikKartlar: AcikKartlar, gorselBant: GorselBant, ideal: Ideal, yan: Yan, sekmeler: Sekmeler, teknik: Teknik, diger: Diger, kurulum: Kurulum }

export default function UrunSayfa() {
  const { pathname } = useLocation()
  const yol = pathname.endsWith('/') ? pathname : pathname + '/'
  const sayfa = urunSayfalari[yol]
  useEffect(() => { if (sayfa) document.title = `${sayfa.baslik} – Solutions to Charge` }, [sayfa])
  if (!sayfa) return null
  const sonOzellik = sayfa.bloklar.map((b) => b.tip).lastIndexOf('ozellik')
  return (
    <div className="urun">
      {sayfa.bloklar.map((b, k) => {
        if (b.tip === 'ozellik') return <Ozellik key={k} b={b} son={k === sonOzellik} />
        const B = BILESEN[b.tip]
        return B ? <B key={k} b={b} /> : null
      })}
    </div>
  )
}
