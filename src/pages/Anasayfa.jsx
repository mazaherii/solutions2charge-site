// Anasayfa: manşet, uçtan uca çözüm kartları, tanıtım videosu ve üç görselli tanıtım bloğu.
import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import { cozumler } from '../data/site'
import { AciSag } from '../components/Ikonlar'
import { Belir, KayanBaslik } from '../components/Belir'
import { DetayliBilgi, GorselKutu, OtoVideo } from '../components/Ortak'
import './Anasayfa.css'

// Büyük tanıtım filmi (116 MB) arşive alınmadı; şimdilik canlı siteden oynatılır.
const TANITIM_FILMI = 'https://solutions2charge.com/wp-content/uploads/2023/06/SOLUTIONS_TO_CHARGE_TR_v4.mp4'

export default function Anasayfa() {
  return (
    <>
      <HeroSlider />

      <section className="as-cozum">
        <div className="kap">
          <div className="as-cozum-ust">
            <KayanBaslik metin="Uçtan Uca Entegre Çözümler" className="as-h4 t-h4" />
            <Link to="/cozumlerimiz/" className="as-detay">Detaylı Bilgi <AciSag /></Link>
          </div>
          <div className="as-kartlar">
            {cozumler.map((c, i) => (
              <Link key={c.yol} to={c.yol} className="as-kart">
                <Belir className="as-kart-ikon" gecikme={(i % 3) * 100}><img src={c.ikon} alt="" width="100" height="100" /></Belir>
                <span className="as-kart-ad">{c.ad}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="as-video">
        <OtoVideo src={TANITIM_FILMI} className="as-video-ic" />
      </section>

      <section className="as-blok as-blok-1">
        <div className="kap as-blok-ic">
          <div className="as-blok-gorsel"><GorselKutu src="/upl/2023/05/G1-540x460-1.jpg" /></div>
          <div className="as-blok-metin">
            <h4 className="as-h4 t-h4">1000'den Fazla Elektrikli Araç Şarj İstasyonu Kurulumunu Tamamladık</h4>
            <p>Türkiye’nin elektrikli araç şarj istasyonları kurulumunda lider markası olarak, 2018 yılından bugüne yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.</p>
            <DetayliBilgi to="/hakkimizda/" />
          </div>
        </div>
      </section>

      <section className="as-blok as-blok-2">
        <div className="kap as-blok-ic">
          <div className="as-blok-metin">
            <h4 className="as-h4 t-h4">Nasıl Fark Yaratıyoruz?</h4>
            <ul className="as-liste">
              <li>Xcharge, Brugg ve Ensto’nun Türkiye Distribütörüyüz.</li>
              <li>Akıllı , güvenilir ve emisyonsuz mobilite sunuyoruz.</li>
              <li>Erişilebilir çözümler sağlıyoruz.</li>
              <li>Şarj istasyonları, altyapıları ve sistem kurulumları konusunda 5 yıllık deneyim ve bilgi birikimine sahibiz.</li>
            </ul>
            <DetayliBilgi to="/hakkimizda/" />
          </div>
          <div className="as-blok-gorsel"><GorselKutu src="/upl/2023/05/G2-540x460-1.jpg" /></div>
        </div>
      </section>

      <section className="as-blok as-blok-3">
        <div className="kap as-blok-ic">
          <div className="as-blok-gorsel"><GorselKutu src="/upl/2023/05/G3-540x460-1.jpg" /></div>
          <div className="as-blok-metin">
            <h4 className="as-h4 t-h4">Anahtar Teslim Çözüm Ortağınız</h4>
            <p className="as-kisa">Yeni nesil enerji çözümlerimiz için şimdi bizimle iletişime geçin.</p>
            <DetayliBilgi to="/cozumlerimiz/" />
          </div>
        </div>
      </section>
    </>
  )
}
