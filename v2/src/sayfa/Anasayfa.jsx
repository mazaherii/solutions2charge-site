// Anasayfa: kayan manşet, sayılar, çözüm kartları, tanıtım filmi, üç tanıtım satırı, ürünler, iş ortakları, teklif bloğu.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Play } from 'lucide-react'
import { Belir, BolumBaslik, IletisimBandi, Sayac } from '../bilesen/Ortak'
import { cozumler, foto, markalar, sayilar, urunKartlari } from '../veri'
import './Anasayfa.css'

// Tanıtım filmi (116 MB) canlı siteden, yalnızca tıklanınca yüklenir.
const TANITIM_FILMI = 'https://solutions2charge.com/wp-content/uploads/2023/06/SOLUTIONS_TO_CHARGE_TR_v4.mp4'

const slaytlar = [
  { gorsel: foto.manset1, baslik: <>Elektrikli araç şarjında<br />geleceği inşa ediyoruz</>, metin: 'Elektrikli araç şarj istasyonları yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.', yol: '/hakkimizda/' },
  { gorsel: foto.manset2, baslik: <>Sürdürülebilir gelecek için<br />yenilikçi enerji çözümleri</>, metin: 'Sürdürülebilir gelecek için elektrikli araç şarj istasyonları, teknolojileri ve ekipmanlarıyla yenilikçi çözümler geliştiriyoruz.', yol: '/cozumlerimiz/' },
]
const SURE = 6500

function Manset() {
  const [aktif, setAktif] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setAktif((a) => (a + 1) % slaytlar.length), SURE)
    return () => clearTimeout(t)
  }, [aktif])
  return (
    <div className="as-manset-kutu">
      {slaytlar.map((s, i) => (
        <div key={i} className={`as-slayt ${i === aktif ? 'aktif' : ''}`} aria-hidden={i !== aktif}>
          <img src={s.gorsel} alt="" fetchPriority={i === 0 ? 'high' : 'low'} />
        </div>
      ))}
      <div className="as-manset-ortu" />
      <div className="as-manset-ic" key={aktif}>
        <h1>{slaytlar[aktif].baslik}</h1>
        <div className="as-manset-sag">
          <p>{slaytlar[aktif].metin}</p>
          <div className="as-manset-dugmeler">
            <Link to={slaytlar[aktif].yol} className="dugme yesil">İncele <ArrowRight /></Link>
            <Link to="/iletisim/" className="dugme beyaz">İletişime geçin</Link>
          </div>
        </div>
      </div>
      <div className="as-noktalar">
        {slaytlar.map((_, i) => (
          <button key={i} type="button" aria-label={`${i + 1}. slayt`} className={i === aktif ? 'aktif' : ''} onClick={() => setAktif(i)}>
            {i === aktif && <span style={{ animationDuration: `${SURE}ms` }} />}
          </button>
        ))}
      </div>
    </div>
  )
}

function Film() {
  const [oynat, setOynat] = useState(false)
  return (
    <div className="as-film">
      {oynat
        ? <video src={TANITIM_FILMI} controls autoPlay playsInline />
        : (
          <button type="button" className="as-film-kapak" onClick={() => setOynat(true)} aria-label="Tanıtım filmini oynat">
            <img src={foto.sehir} alt="" loading="lazy" />
            <span className="as-film-ortu" />
            <span className="as-film-yazi"><small>Tanıtım filmi</small><b>Solutions to Charge’ı yakından tanıyın</b></span>
            <span className="as-film-dugme"><Play /></span>
          </button>
        )}
    </div>
  )
}

export function UrunKarti({ u, i = 0 }) {
  return (
    <Belir as={Link} to={u.yol} className="urun-kart" gecikme={(i % 4) * 80}>
      <div className="uk-gorsel"><img src={u.img} alt={u.ad} loading="lazy" /></div>
      <span className="uk-tur">{u.tur}</span>
      <h3 className="uk-ad">{u.ad}</h3>
      <p className="uk-ozet">{u.ozet}</p>
      <div className="uk-cipler">{u.cipler.map((c) => <span key={c} className="cip">{c}</span>)}</div>
      <span className="uk-ok"><ArrowUpRight /></span>
    </Belir>
  )
}

// Çözüm kartları: koyu ve açık kartların karışık dizildiği ızgara (iki kartta saha fotoğrafı).
const kartDuzeni = { '/donanim/': 'koyu', '/kurulum/': 'genis', '/bakim-ve-onarim/': 'genis koyu' }

export function CozumKartlari() {
  return (
    <div className="as-cozumler">
      {cozumler.map((c, i) => (
        <Belir as={Link} to={c.yol} key={c.yol} className={`cozum-kart ${kartDuzeni[c.yol] || ''}`} gecikme={(i % 4) * 70}>
          <div className="ck-metin">
            <div className="ck-ust">
              <h3>{c.ad}</h3>
              <span className="ck-ikon"><img src={c.ikon} alt="" /></span>
            </div>
            <ul>{c.maddeler.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
          {c.gorsel && <div className="ck-foto"><img src={c.gorsel} alt="" loading="lazy" /></div>}
          <span className="ck-ok"><ArrowUpRight /></span>
        </Belir>
      ))}
    </div>
  )
}

export default function Anasayfa() {
  return (
    <>
      <section className="as-manset">
        <div className="kap">
          <Manset />
          <div className="as-sayilar">
            {sayilar.map((s, i) => (
              <Belir key={s.ad} className="as-sayi" gecikme={i * 70}>
                <b><Sayac hedef={s.hedef} yil={s.yil} />{s.ek}</b>
                <span>{s.ad}</span>
              </Belir>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum sik">
        <div className="kap">
          <BolumBaslik etiket="Çözümlerimiz" baslik="Uçtan uca entegre çözümler"
            sag={<Link to="/cozumlerimiz/" className="ok-baglanti">Detaylı bilgi <ArrowRight /></Link>} />
          <CozumKartlari />
        </div>
      </section>

      <section className="as-film-bolum">
        <div className="kap"><Belir><Film /></Belir></div>
      </section>

      <section className="bolum">
        <div className="kap as-satirlar">
          <Belir className="as-satir">
            <div className="as-satir-foto"><img src={foto.arac} alt="Elektrikli araç ve şarj istasyonu" loading="lazy" /></div>
            <div className="as-satir-metin">
              <span className="as-no">/ 01</span>
              <h2><mark>1000’den fazla</mark> elektrikli araç şarj istasyonu kurulumunu tamamladık</h2>
              <p>Türkiye’nin elektrikli araç şarj istasyonları kurulumunda lider markası olarak, 2018 yılından bugüne yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.</p>
              <Link to="/hakkimizda/" className="dugme cizgili">Detaylı bilgi <ArrowRight /></Link>
            </div>
          </Belir>
          <Belir className="as-satir ters">
            <div className="as-satir-foto"><img src={foto.sarj} alt="Şarj göstergesi" loading="lazy" /></div>
            <div className="as-satir-metin">
              <span className="as-no">/ 02</span>
              <h2>Nasıl <mark>fark yaratıyoruz?</mark></h2>
              <ul className="onay-liste">
                <li><Check /><span>Xcharge, Brugg ve Ensto’nun Türkiye distribütörüyüz.</span></li>
                <li><Check /><span>Akıllı, güvenilir ve emisyonsuz mobilite sunuyoruz.</span></li>
                <li><Check /><span>Erişilebilir çözümler sağlıyoruz.</span></li>
                <li><Check /><span>Şarj istasyonları, altyapıları ve sistem kurulumları konusunda 5 yıllık deneyim ve bilgi birikimine sahibiz.</span></li>
              </ul>
              <Link to="/hakkimizda/" className="dugme cizgili">Detaylı bilgi <ArrowRight /></Link>
            </div>
          </Belir>
          <Belir className="as-satir">
            <div className="as-satir-foto"><img src={foto.veri} alt="Şehir ve veri akışı" loading="lazy" /></div>
            <div className="as-satir-metin">
              <span className="as-no">/ 03</span>
              <h2><mark>Anahtar teslim</mark> çözüm ortağınız</h2>
              <p>Yeni nesil enerji çözümlerimiz için şimdi bizimle iletişime geçin.</p>
              <Link to="/cozumlerimiz/" className="dugme cizgili">Detaylı bilgi <ArrowRight /></Link>
            </div>
          </Belir>
        </div>
      </section>

      <section className="bolum gri">
        <div className="kap">
          <BolumBaslik etiket="Ürünler" baslik="XCharge şarj istasyonları"
            aciklama="Konut otoparkından otoyola, AC’den 400 kW ultra-hızlı şarja kadar her ihtiyaca uygun, ödüllü istasyonlar."
            sag={<Link to="/donanim/" className="ok-baglanti">Tüm donanımlar <ArrowRight /></Link>} />
          <div className="urun-izgara">
            {urunKartlari.map((u, i) => <UrunKarti key={u.yol} u={u} i={i} />)}
          </div>
        </div>
      </section>

      <section className="bolum sik">
        <div className="kap">
          <BolumBaslik etiket="İşbirliklerimiz" baslik="Bugün, yarın ve her zaman"
            aciklama="S2C, bu alandaki faaliyetlerini birçok farklı değerli firma ile işbirliği ve hizmet sağlayıcı olarak yürütmekte ve pazardaki yerini her geçen gün arttırmaktadır." />
          <div className="logo-serit" aria-label="İş ortakları">
            <div className="logo-kayan">
              {[...markalar, ...markalar].map((m, i) => <img key={i} src={m.src} alt={i < markalar.length ? m.ad : ''} loading="lazy" />)}
            </div>
          </div>
        </div>
      </section>

      <IletisimBandi />
    </>
  )
}
