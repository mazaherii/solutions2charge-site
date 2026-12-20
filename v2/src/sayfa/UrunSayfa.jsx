// XCharge ürün sayfası: ../src/data/urunler.js'teki bölüm listesini v2 düzeniyle sırayla çizer (içerik ve medya aynı).
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, FileDown } from 'lucide-react'
import { urunSayfalari } from '../../../src/data/urunler'
import { ikon } from '../../../src/data/urunIkon'
import { Belir, BolumBaslik, IletisimBandi, OtoVideo } from '../bilesen/Ortak'
import { urunKartlari } from '../veri'
import { UrunKarti } from './Anasayfa'
import './UrunSayfa.css'

const Svg = ({ id }) => <span className="us-svg" dangerouslySetInnerHTML={{ __html: ikon[id] || '' }} />
const Satirli = ({ t }) => t.split('\n').map((s, i, a) => <span key={i}>{s}{i < a.length - 1 && <br />}</span>)

function Ust({ b, pdf, kart }) {
  const ince = b.satirlar.filter((s) => !s.kalin).map((s) => s.t).join(' ')
  const kalin = b.satirlar.filter((s) => s.kalin).map((s) => s.t).join(' ')
  return (
    <section className="us-ust">
      <div className="kap us-ust-ic">
        <div className="us-ust-metin">
          <nav className="su-iz" aria-label="Konum">
            <Link to="/">Anasayfa</Link><span className="su-ayrac">/</span>
            <Link to="/donanim/">Donanım</Link><span className="su-ayrac">/</span>
            <span aria-current="page">{kart?.ad}</span>
          </nav>
          <div className="ust-etiket">{ince}</div>
          <h1>{kalin}</h1>
          <p className="us-aciklama">{b.aciklama}</p>
          {b.ikonlar && (
            <div className="us-degerler">
              {b.ikonlar.map((k) => (
                <div key={k.id} className="us-deger">
                  <Svg id={k.id} />
                  <b>{k.deger}</b>
                  <small>{k.etiket}</small>
                </div>
              ))}
            </div>
          )}
          <div className="us-dugmeler">
            <Link to="/iletisim/" className="dugme ana">Teklif alın <ArrowRight /></Link>
            {pdf && pdf.href !== '#' && <a href={pdf.href} target="_blank" rel="noreferrer" className="dugme cizgili"><FileDown /> Teknik föy (PDF)</a>}
          </div>
          {(b.odul || b.odulBuyuk) && <img className="us-odul" src={b.odul || b.odulBuyuk} alt="Ödül" loading="lazy" />}
        </div>
        <div className={`us-ust-medya ${b.video ? '' : 'gorsel'}`}>
          {b.video ? <OtoVideo src={b.video} className="us-ust-video" /> : <img src={b.gorsel} alt={kalin} />}
        </div>
      </div>
    </section>
  )
}

function Giris({ b }) {
  return (
    <section className="us-giris">
      <Belir className="kap">
        <h2>{b.h4}</h2>
        {b.p && <p><Satirli t={b.p} /></p>}
      </Belir>
    </section>
  )
}

const VideoBlok = ({ b }) => (
  <section className="us-blok"><Belir className="kap"><OtoVideo src={b.src} className="us-video" style={{ aspectRatio: b.oran }} /></Belir></section>
)

function Kartlar({ b }) {
  return (
    <section className="us-blok">
      <div className="kap us-ikili">
        {b.kartlar.map((k, i) => (
          <Belir key={k.h3} className="us-kart" gecikme={i * 100}>
            {k.video ? <OtoVideo src={k.video} className="us-kart-medya" /> : <img className="us-kart-medya" src={k.img} alt="" loading="lazy" />}
            <div className="us-kart-metin"><h3>{k.h3}</h3><p>{k.p}</p></div>
          </Belir>
        ))}
      </div>
    </section>
  )
}

function Bant({ b }) {
  return (
    <section className="us-blok">
      <Belir className="kap">
        <div className="us-bant">
          <OtoVideo src={b.video} className="us-video" style={{ aspectRatio: '1220 / 686' }} />
          <div className="us-cam"><h3>{b.h3}</h3><p>{b.p}</p></div>
        </div>
      </Belir>
    </section>
  )
}

function AcikKartlar({ b }) {
  return (
    <section className="us-blok">
      <div className="kap us-acik">
        {b.kartlar.map((k, i) => (
          <Belir key={k.h3} className="us-acik-kart" gecikme={i * 100} style={{ flexGrow: k.genislik }}>
            <div><h3>{k.h3}</h3><p><Satirli t={k.p} /></p></div>
            <img src={k.img} alt="" loading="lazy" />
          </Belir>
        ))}
      </div>
    </section>
  )
}

function GorselBant({ b }) {
  return (
    <section className="us-blok">
      <Belir className="kap">
        <div className="us-gbant">
          <img src={b.img} alt="" loading="lazy" />
          <div><h3>{b.h3}</h3><p>{b.p}</p></div>
        </div>
      </Belir>
    </section>
  )
}

function Ideal({ b }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (b.resimler.length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % b.resimler.length), 4000)
    return () => clearInterval(t)
  }, [b.resimler.length])
  return (
    <section className="bolum beyaz us-ideal">
      <div className="kap us-ideal-ic">
        <Belir>
          <div className="ust-etiket">Kullanım alanları</div>
          <h2 className="b-baslik orta">{b.baslik}</h2>
          <ul className="us-ideal-liste">
            {b.ikonlar.map((k) => <li key={k.id}><Svg id={k.id} /><span>{k.ad}</span></li>)}
          </ul>
        </Belir>
        <Belir className="us-ideal-gorsel" gecikme={100}>
          {b.resimler.map((r, k) => <img key={r} src={r} alt="" loading="lazy" className={k === i ? 'aktif' : ''} />)}
        </Belir>
      </div>
    </section>
  )
}

function Yan({ b }) {
  return (
    <section className="us-blok">
      <div className="kap us-yan">
        <Belir><OtoVideo src={b.video} className="us-video" style={{ aspectRatio: '16 / 10' }} /></Belir>
        <Belir gecikme={100}><h2 className="b-baslik orta">{b.h4}</h2><p className="b-aciklama">{b.p}</p></Belir>
      </div>
    </section>
  )
}

function Sekmeler({ b }) {
  const [i, setI] = useState(0)
  const s = b.sekmeler[i]
  return (
    <section className="us-blok">
      <Belir className="kap">
        <h2 className="us-sekme-baslik">{b.baslik}</h2>
        <div className="us-sekmeler" role="tablist">
          {b.sekmeler.map((x, k) => (
            <button key={x.ad} type="button" role="tab" aria-selected={k === i} className={k === i ? 'aktif' : ''} onClick={() => setI(k)}>{x.ad}</button>
          ))}
        </div>
        <div className="us-sekme-ic" role="tabpanel">
          <OtoVideo key={s.video} src={s.video} className="us-video" style={{ aspectRatio: '1220 / 686' }} />
          <p>{s.metin}</p>
        </div>
      </Belir>
    </section>
  )
}

function Kurulum({ b }) {
  return (
    <section className="us-blok">
      <div className="kap us-ikili">
        {[b.sol, b.sag].map((k, i) => (
          <Belir key={k.h3} className="us-kart" gecikme={i * 100}>
            {k.video ? <OtoVideo src={k.video} className="us-kart-medya" /> : <img className="us-kart-medya" src={k.zemin} alt="" loading="lazy" />}
            <div className="us-kart-metin"><h3>{k.h3}</h3><p>{k.p}</p></div>
          </Belir>
        ))}
      </div>
    </section>
  )
}

function Teknik({ b }) {
  return (
    <section className="bolum sik">
      <div className="kap us-teknik">
        <Belir>
          <div className="ust-etiket">{b.h4}</div>
          <p className="us-teknik-p">{b.p.replace(/\.(?=\S)/g, '. ')}</p>
          <ul className="us-teknik-liste">{b.liste.map((m) => <li key={m}>{m}</li>)}</ul>
        </Belir>
        <Belir className="us-teknik-gorsel" gecikme={100}><img src={b.gorsel} alt="" loading="lazy" /></Belir>
      </div>
    </section>
  )
}

function Hucre({ o }) {
  if (o.img) return <img className="oz-img" src={o.img} alt="" loading="lazy" />
  if (o.h) return <h4 className="oz-alt">{o.t}</h4>
  return <div className="oz-satir"><dt>{o.k}</dt>{o.v && <dd>{o.v}</dd>}</div>
}

function Ozellik({ b }) {
  const gorseller = b.veri.filter((x) => x.img)
  const ogeler = b.veri.filter((x) => !x.img)
  return (
    <section className="bolum us-ozellik" id="teknik-ozellikler">
      <div className="kap">
        <BolumBaslik etiket="Teknik özellikler" baslik="Ayrıntılı bilgiler" orta />
        <div className={`oz-ic ${gorseller.length ? '' : 'tek'}`}>
          {gorseller.length > 0 && <div className="oz-gorsel">{gorseller.map((g) => <img key={g.img} src={g.img} alt="" loading="lazy" />)}</div>}
          <div className="oz-tablo">
            {ogeler.map((x, i) => {
              if (x.h === 'h3') return <h3 key={i} className="oz-baslik">{x.t}</h3>
              if (x.h) return <h4 key={i} className="oz-alt">{x.t}</h4>
              if (x.ayrac) return null
              if (x.satir) return (
                <dl key={i} className="oz-grup" style={{ '--sutun': x.satir.length }}>
                  {x.satir.map((sut, k) => <div key={k} className="oz-sutun">{sut.map((o, j) => <Hucre key={j} o={o} />)}</div>)}
                </dl>
              )
              if (x.k) return <dl key={i} className="oz-grup"><Hucre o={x} /></dl>
              return null
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Diger({ b }) {
  const liste = b.urunler.map((u) => urunKartlari.find((k) => k.yol === u.yol)).filter(Boolean)
  return (
    <section className="bolum beyaz">
      <div className="kap">
        <BolumBaslik etiket="Ürünler" baslik={b.baslik || 'Diğer ürünlerimiz'} orta />
        <div className="urun-izgara us-diger">{liste.map((u, i) => <UrunKarti key={u.yol} u={u} i={i} />)}</div>
      </div>
    </section>
  )
}

const bilesen = { giris: Giris, video: VideoBlok, kartlar: Kartlar, bant: Bant, acikKartlar: AcikKartlar, gorselBant: GorselBant, ideal: Ideal, yan: Yan, sekmeler: Sekmeler, kurulum: Kurulum, teknik: Teknik, ozellik: Ozellik, diger: Diger }

export default function UrunSayfa() {
  const { pathname } = useLocation()
  const sayfa = urunSayfalari[pathname] || urunSayfalari[pathname + '/']
  if (!sayfa) return null
  const kart = urunKartlari.find((k) => k.yol === pathname || k.yol === pathname + '/')
  const pdf = sayfa.bloklar.find((b) => b.tip === 'pdf')
  return (
    <div className="urun-sayfa">
      {sayfa.bloklar.map((b, i) => {
        if (b.tip === 'ust') return <Ust key={i} b={b} pdf={pdf} kart={kart} />
        const B = bilesen[b.tip]
        return B ? <B key={i} b={b} /> : null
      })}
      <IletisimBandi baslik="Bu istasyon işletmenize uygun mu?" metin="Keşif, fizibilite ve kurulum için uzman ekibimizle görüşün." />
    </div>
  )
}
