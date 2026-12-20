// Anasayfa: manşet, sayılar, çözümler, fark, ürünler, süreç, tanıtım filmi, iş ortakları ve iletişim bandı.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Play } from 'lucide-react'
import { Belir, BolumBaslik, IletisimBandi, Sayac } from '../bilesen/Ortak'
import { cozumler, gorsel, markalar, sayilar, surec, urunKartlari } from '../veri'
import './Anasayfa.css'

// Tanıtım filmi (116 MB) canlı siteden, yalnızca tıklanınca yüklenir.
const TANITIM_FILMI = 'https://solutions2charge.com/wp-content/uploads/2023/06/SOLUTIONS_TO_CHARGE_TR_v4.mp4'

function Film() {
  const [oynat, setOynat] = useState(false)
  return (
    <div className="as-film">
      {oynat
        ? <video src={TANITIM_FILMI} controls autoPlay playsInline />
        : (
          <button type="button" className="as-film-kapak" onClick={() => setOynat(true)} aria-label="Tanıtım filmini oynat">
            <img src={gorsel('hero-carport')} alt="" loading="lazy" />
            <span className="as-film-ortu" />
            <span className="as-film-dugme"><Play /></span>
            <span className="as-film-yazi"><b>Tanıtım filmi</b><small>Solutions to Charge’ı yakından tanıyın</small></span>
          </button>
        )}
    </div>
  )
}

export function UrunKarti({ u, i = 0 }) {
  return (
    <Belir gecikme={(i % 4) * 90}>
      <Link to={u.yol} className="urun-kart">
        <div className="uk-gorsel"><img src={u.img} alt={u.ad} loading="lazy" /></div>
        <div className="uk-govde">
          <span className="uk-tur">{u.tur}</span>
          <h3 className="uk-ad">{u.ad}</h3>
          <p className="uk-ozet">{u.ozet}</p>
          <div className="uk-cipler">{u.cipler.map((c) => <span key={c} className="cip gri">{c}</span>)}</div>
        </div>
        <span className="uk-ok"><ArrowUpRight /></span>
      </Link>
    </Belir>
  )
}

export default function Anasayfa() {
  return (
    <>
      <section className="as-manset">
        <div className="as-manset-kutu">
          <picture>
            <img src={gorsel('hero-sarj')} alt="Otoparkta elektrikli aracı şarj eden DC şarj istasyonu" fetchPriority="high" />
          </picture>
          <div className="as-manset-ortu" />
          <div className="kap as-manset-ic">
            <div className="as-manset-metin">
              <div className="ust-etiket">Türkiye’nin şarj altyapısı uzmanı</div>
              <h1>Elektrikli araç şarjında geleceği inşa ediyoruz.</h1>
              <p>Elektrikli araç şarj istasyonları yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.</p>
              <div className="as-manset-dugmeler">
                <Link to="/cozumlerimiz/" className="dugme koyu">Çözümlerimizi inceleyin <ArrowRight /></Link>
                <Link to="/iletisim/" className="dugme cizgili">İletişime geçin</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="kap">
          <div className="as-sayilar">
            {sayilar.map((s, i) => (
              <Belir key={s.ad} className="as-sayi" gecikme={i * 80}>
                <b><Sayac hedef={s.hedef} yil={s.yil} />{s.ek}</b>
                <span>{s.ad}</span>
              </Belir>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum sik">
        <div className="kap">
          <BolumBaslik etiket="Uçtan uca entegre çözümler" baslik={<>Şarj altyapınız için<br />tek çözüm ortağı</>}
            aciklama="Donanımdan kuruluma, yönetim platformundan bakıma kadar şarj istasyonu yatırımınızın her adımında yanınızdayız."
            sag={<Link to="/cozumlerimiz/" className="dugme cizgili">Tüm çözümler <ArrowRight /></Link>} />
          <div className="as-cozumler">
            {cozumler.map((c, i) => (
              <Belir key={c.yol} gecikme={(i % 3) * 90}>
                <Link to={c.yol} className="cozum-kart">
                  <div className="foto ck-foto"><img src={gorsel(c.gorsel)} alt="" loading="lazy" /></div>
                  <div className="ck-govde">
                    <span className="ck-no">{c.no}</span>
                    <h3>{c.ad}</h3>
                    <p>{c.kisa}</p>
                    <span className="ok-baglanti">Detaylı bilgi <ArrowRight /></span>
                  </div>
                </Link>
              </Belir>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum beyaz">
        <div className="kap as-fark">
          <Belir className="foto as-fark-foto"><img src={gorsel('otopark-hava')} alt="Şarj istasyonlarıyla donatılmış otopark" loading="lazy" /></Belir>
          <div className="as-fark-metin">
            <Belir>
              <div className="ust-etiket">Nasıl fark yaratıyoruz?</div>
              <h2 className="b-baslik orta">1000’den fazla şarj istasyonu kurulumunu tamamladık.</h2>
              <p className="b-aciklama">Türkiye’nin elektrikli araç şarj istasyonları kurulumunda lider markası olarak, 2018 yılından bugüne yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.</p>
            </Belir>
            <Belir as="ul" className="onay-liste as-fark-liste" gecikme={120}>
              <li><Check /><span>Xcharge, Brugg ve Ensto’nun Türkiye distribütörüyüz.</span></li>
              <li><Check /><span>Akıllı, güvenilir ve emisyonsuz mobilite sunuyoruz.</span></li>
              <li><Check /><span>Erişilebilir çözümler sağlıyoruz.</span></li>
              <li><Check /><span>Şarj istasyonları, altyapıları ve sistem kurulumları konusunda 5 yıllık deneyim ve bilgi birikimine sahibiz.</span></li>
            </Belir>
            <Belir gecikme={200}><Link to="/hakkimizda/" className="dugme koyu">Biz kimiz? <ArrowRight /></Link></Belir>
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="kap">
          <BolumBaslik etiket="Ürünler" baslik="XCharge şarj istasyonları"
            aciklama="Konut otoparkından otoyola, AC’den 400 kW ultra-hızlı şarja kadar her ihtiyaca uygun, ödüllü istasyonlar."
            sag={<Link to="/donanim/" className="dugme cizgili">Donanım çözümleri <ArrowRight /></Link>} />
          <div className="urun-izgara">
            {urunKartlari.map((u, i) => <UrunKarti key={u.yol} u={u} i={i} />)}
          </div>
        </div>
      </section>

      <section className="bolum lacivert-bolum">
        <div className="kap">
          <BolumBaslik acik etiket="Çalışma şeklimiz" baslik={<>Fikirden çalışan istasyona,<br />dört adımda</>} />
          <ol className="as-surec">
            {surec.map((s, i) => (
              <Belir as="li" key={s.ad} gecikme={i * 100}>
                <span className="as-surec-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.ad}</h3>
                <p>{s.metin}</p>
              </Belir>
            ))}
          </ol>
          <Belir><Film /></Belir>
        </div>
      </section>

      <section className="bolum sik">
        <div className="kap">
          <Belir className="as-ortak-ust">
            <div className="ust-etiket">İşbirliklerimiz</div>
            <p>S2C, bu alandaki faaliyetlerini birçok farklı değerli firma ile işbirliği ve hizmet sağlayıcı olarak yürütüyor.</p>
          </Belir>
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
