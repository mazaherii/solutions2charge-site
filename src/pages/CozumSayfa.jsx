// Çözüm alt sayfası şablonu (Donanım, Proje Yönetimi, Kurulum, Yönetim Platformu, Mobil Uygulama, Bakım ve Onarım).
import { useLocation } from 'react-router-dom'
import { cozumler } from '../data/site'
import { cozumMetin } from '../data/cozumMetin'
import { DetayliBilgi, GorselKutu } from '../components/Ortak'
import './CozumSayfa.css'

// Madde başına küçük marka logosu (canlıda Kurulum ve Yönetim Platformu'nda).
const maddeLogosu = {
  'Web tabanlı takip platformu': '/upl/2023/06/logo-SERV.svg',
  'Akıllı enerji yönetimi sunan SaaS platformu': '/upl/2023/06/logo-PLAT.svg',
}

// Donanım sayfasındaki ürün satırları (görsel solda/sağda sırayla).
const donanimUrunleri = [
  { ad: 'XCharge C2EU AC Şarj İstasyonu', gorsel: '/upl/2022/07/C2EU-2.png', yol: '/xcharge-c2eu-ac-sarj-istasyonu/', metin: ['Reddot Award 2016: best of the best ödülü olan C2EU istasyonumuz, özel otopark, halka açık ve yarı halka açık alanlar gibi ideal konumlarda akıllı ve kullanımı kolay şarj desteği sağlar.'] },
  { ad: 'XCharge C6EU Akıllı DC Şarj İstasyonu', gorsel: '/upl/2022/07/c6eu-1.png', yol: '/xcharge-c6eu-akilli-dc-sarj-istasyonu/', metin: ['Reddot 2016 kazananı olarak , C6EU geleceğin hızlı şarj ihtiyacını karşılamak için tasarlanmıştır.', "Tüm XCHARGE DC şarj istasyonları gibi DC hızlı şarj cihazıyla en üst düzey EV şarj deneyimi olan C6EU, operatör için bireysel yapılandırma seçenekleriyle etkileyicidir: çıkış gücü 200 kW'a kadar adım adım seçilebilir."] },
  { ad: 'XCharge C7EU Ultra-hızlı Şarj İstasyonu', gorsel: '/upl/2025/02/c7-prodd.jpg', yol: '/xcharge-c7eu-ultra-hizli-sarj-istasyonu/', metin: ["C7 Ultra-hızlı Şarj Cihazı, bağımsız, kompakt bir tasarımda 400kW'a kadar çıkışla elektrikli araç şarj deneyimini yeniden tanımlıyor."] },
  { ad: 'Batarya Entegreli Şarj İstasyonu Net Zero Series', gorsel: '/upl/2022/07/Battery-integrated-Charger-Net-Zero-Series-2.jpg', yol: '/xcharge-batarya-entegreli-sarj-istasyonu-net-zero-series/', metin: ['Net Zero Series tümüyle yeni , yüksek ve akıllı yazılım sistemi sunar. Hızlı şarjın heryerde ulaşılabilir olduğu bir dünya Net Zero Series Şarj İstasyonu 19 inch dokunulabilir ekran ve sıvı soğutmalı lityum-ion bataryaya sahip bir hızlı şarj istasyonudur.Aynı anda 2 araca 210 kw’a kadar çıkış gücü sunar.'] },
]

function Kontrol() {
  return <img src="/upl/2023/06/chkck-2.svg" alt="" width="35" height="29" className="cs-tik" />
}

export default function CozumSayfa() {
  const { pathname } = useLocation()
  const c = cozumler.find((x) => pathname.startsWith(x.yol))
  const anahtar = c.yol.replaceAll('/', '')
  let paragraflar = cozumMetin[anahtar]
  const kurulumKart = anahtar === 'kurulum' ? paragraflar[paragraflar.length - 1] : null
  if (kurulumKart) paragraflar = paragraflar.slice(0, -1)

  return (
    <>
      <section className="cs-ust">
        <div className="kap cs-ust-ic">
          <div className="cs-ikon"><img src={c.ikon} alt="" width="228" height="228" /></div>
          <div className="cs-govde">
            <h2 className="cs-baslik t-h2">{c.ad}</h2>
            <ul className="cs-liste">
              {c.maddeler.map((m) => (
                <li key={m}><Kontrol />{maddeLogosu[m] && <img src={maddeLogosu[m]} alt="" width="35" height="18" className="cs-logo" />}<span>{m}</span></li>
              ))}
            </ul>
            <div className="cs-metin">{paragraflar.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}</div>
          </div>
        </div>
      </section>

      {anahtar === 'donanim' && donanimUrunleri.map((u, i) => (
        <section key={u.yol} className={'cs-urun' + (i % 2 ? ' ters' : '')}>
          <div className="kap cs-urun-ic">
            <div className="cs-urun-gorsel"><GorselKutu src={u.gorsel} alt={u.ad} yukseklik={570} className="beyaz" /></div>
            <div className="cs-urun-metin">
              <h4 className="cs-urun-ad t-h4">{u.ad}</h4>
              <p>{u.metin.map((m, k) => <span key={k}>{m}{k < u.metin.length - 1 && <br />}</span>)}</p>
              <DetayliBilgi to={u.yol} />
            </div>
          </div>
        </section>
      ))}

      {kurulumKart && (
        <section className="cs-kurulum">
          <div className="kap cs-kurulum-ic">
            <div className="cs-kurulum-gorsel"><img src="/upl/2022/10/ins-colored-1.jpg" alt="Şarj istasyonu kurulumu" /></div>
            <div className="cs-kurulum-kol">
              <div className="cs-kurulum-kart">
                <div className="cs-kart-ortu" />
                <h3 className="t-h3"><span className="ince">Şarj İstasyonu </span><span>Kurulumu</span></h3>
                <p>{kurulumKart}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {anahtar === 'bakim-ve-onarim' && (
        <section className="cs-bakim">
          <div className="kap"><img src="/upl/2022/10/ins-colored-2.jpg" alt="Bakım ve onarım" /></div>
        </section>
      )}
    </>
  )
}
