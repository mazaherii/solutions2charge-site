// Biz Kimiz?: başlık şeridi, "Değişime Biz Yön Veriyoruz", sayaçlar ve "Anahtar Teslim Çözüm Ortağınız".
import { Link } from 'react-router-dom'
import { SayfaBasligi } from '../components/Ortak'
import Sayac from '../components/Sayac'
import './Hakkimizda.css'

const sayilar = [
  { hedef: 1000, ad: 'Şarj İstasyonu kurduk' },
  { hedef: 24, ad: 'Kuruma hizmet verdik' },
  { hedef: 320, ad: 'Proje yönettik' },
]

export default function Hakkimizda() {
  return (
    <>
      <SayfaBasligi gorsel="/upl/2023/05/HE3-2000x750-1.jpg" ince="Elektrikli Araç Şarjinda" kalin="Geleceği İnşa Ediyoruz!" />
      <section className="hk-blok">
        <div className="kap hk-blok-ic">
          <div className="hk-metin">
            <h2 className="hk-h2 t-h2">Değişime<br />Biz Yön Veriyoruz</h2>
            <p>Elektrikli araç şarj istasyonları yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz. <br /><br /> Türkiye’nin elektrikli araç şarj istasyonları kurulumunda lider markası olarak, 2018 yılından bugüne yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.</p>
          </div>
          <div className="hk-gorsel"><img src="/upl/2023/05/G4-540x460-1.jpg" alt="Image" width="540" height="460" /></div>
        </div>
      </section>
      <section className="hk-sayilar">
        <div className="kap hk-sayilar-ic">
          {sayilar.map((s) => (
            <div key={s.ad} className="hk-sayi">
              <div className="hk-rakam"><Sayac hedef={s.hedef} />+</div>
              <h6 className="t-h6">{s.ad}</h6>
            </div>
          ))}
        </div>
      </section>
      <section className="hk-blok">
        <div className="kap hk-blok-ic ters">
          <div className="hk-metin">
            <h2 className="hk-h2 t-h2">Anahtar Teslim<br />Çözüm Ortağınız</h2>
            <p>Yeni nesil enerji çözümlerimiz için şimdi bizimle iletişime geçin.</p>
            <Link to="/cozumlerimiz/" className="hk-bilgi">Bilgi için →</Link>
          </div>
          <div className="hk-gorsel"><img src="/upl/2023/05/G3-540x460_1.jpg" alt="Image" width="540" height="460" /></div>
        </div>
      </section>
    </>
  )
}
