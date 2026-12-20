// Biz Kimiz?: hikâye, sayılar, distribütörlükler, değerler ve iş ortakları.
import { Link } from 'react-router-dom'
import { ArrowRight, BatteryCharging, Leaf, ShieldCheck, Workflow } from 'lucide-react'
import { Belir, BolumBaslik, IletisimBandi, Sayac, SayfaUst } from '../bilesen/Ortak'
import { gorsel, markalar, sayilar } from '../veri'
import './Kurumsal.css'

const degerler = [
  { ikon: BatteryCharging, ad: 'Akıllı', metin: 'Yenilikçi teknolojiler ve akıllı enerji yönetimiyle verimli şarj altyapısı.' },
  { ikon: ShieldCheck, ad: 'Güvenilir', metin: 'Sertifikalı ürünler, güvenliği öne alan kurulum ve kesintisiz servis.' },
  { ikon: Leaf, ad: 'Emisyonsuz', metin: 'Sürdürülebilir bir gelecek için emisyonsuz mobiliteye katkı.' },
  { ikon: Workflow, ad: 'Uçtan uca', metin: 'Fizibiliteden markalamaya, kurulumdan bakıma tek çözüm ortağı.' },
]

export default function Hakkimizda() {
  return (
    <>
      <SayfaUst iz={[{ ad: 'Biz Kimiz?' }]} baslik="Elektrikli araç şarjında geleceği inşa ediyoruz" foto={gorsel('ofis')} />

      <section className="bolum sik">
        <div className="kap hk-hikaye">
          <Belir>
            <div className="ust-etiket">Değişime biz yön veriyoruz</div>
            <h2 className="b-baslik orta">2018’den bu yana Türkiye’nin şarj altyapısını birlikte kuruyoruz.</h2>
          </Belir>
          <Belir className="hk-hikaye-metin" gecikme={100}>
            <p>Elektrikli araç şarj istasyonları yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.</p>
            <p>Türkiye’nin elektrikli araç şarj istasyonları kurulumunda lider markası olarak, 2018 yılından bugüne yenilikçi teknolojileri ve uçtan uca entegre çözümlerimizle sektörümüze öncülük ediyoruz.</p>
            <p>Xcharge, Brugg ve Ensto’nun Türkiye distribütörü olarak dünyanın lider markalarının ürünlerini, yıllara dayanan saha deneyimimizle birleştiriyoruz.</p>
          </Belir>
        </div>
        <div className="kap">
          <div className="hk-sayilar">
            {sayilar.map((s, i) => (
              <Belir key={s.ad} className="hk-sayi" gecikme={i * 80}>
                <b><Sayac hedef={s.hedef} yil={s.yil} />{s.ek}</b>
                <span>{s.ad}</span>
              </Belir>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum beyaz">
        <div className="kap">
          <BolumBaslik etiket="Neye inanıyoruz?" baslik="Akıllı, güvenilir ve emisyonsuz mobilite" orta />
          <div className="hk-degerler">
            {degerler.map((d, i) => (
              <Belir key={d.ad} className="hk-deger" gecikme={i * 80}>
                <span className="hk-deger-ikon"><d.ikon /></span>
                <h3>{d.ad}</h3>
                <p>{d.metin}</p>
              </Belir>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="kap hk-ikili">
          <Belir className="foto hk-ikili-foto"><img src={gorsel('hero-carport')} alt="Güneş enerjili şarj otoparkı" loading="lazy" /></Belir>
          <Belir className="hk-ikili-metin" gecikme={100}>
            <div className="ust-etiket">Bugün, yarın ve her zaman</div>
            <h2 className="b-baslik orta">İşbirliklerimiz</h2>
            <p className="b-aciklama">S2C, bu alandaki faaliyetlerini birçok farklı değerli firma ile işbirliği ve hizmet sağlayıcı olarak yürütmekte ve pazardaki yerini her geçen gün arttırmaktadır.</p>
            <div className="hk-mini-logolar">{markalar.slice(0, 6).map((m) => <img key={m.ad} src={m.src} alt={m.ad} loading="lazy" />)}</div>
            <Link to="/referanslarimiz/" className="dugme koyu">Referanslarımız <ArrowRight /></Link>
          </Belir>
        </div>
      </section>
      <IletisimBandi />
    </>
  )
}
