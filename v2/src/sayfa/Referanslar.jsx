// Referanslarımız: iş ortağı logoları ve saha fotoğrafı.
import { Belir, IletisimBandi, SayfaUst } from '../bilesen/Ortak'
import { gorsel, markalar } from '../veri'
import './Kurumsal.css'

export default function Referanslar() {
  return (
    <>
      <SayfaUst iz={[{ ad: 'Referanslarımız' }]} baslik="Türkiye’nin lider kurumlarının güvenilir çözüm ortağı"
        aciklama="S2C, bu alandaki faaliyetlerini birçok farklı değerli firma ile işbirliği ve hizmet sağlayıcı olarak yürütmekte ve pazardaki yerini her geçen gün arttırmaktadır."
        foto={gorsel('hub')} />
      <section className="bolum sik">
        <div className="kap">
          <div className="rf-izgara">
            {markalar.map((m, i) => (
              <Belir key={m.ad} className="rf-logo" gecikme={(i % 5) * 60}><img src={m.src} alt={m.ad} loading="lazy" /></Belir>
            ))}
          </div>
        </div>
      </section>
      <IletisimBandi baslik="Size özel çözümünüzü isteyin" metin="İşletmenize uygun şarj altyapısını birlikte planlayalım." />
    </>
  )
}
