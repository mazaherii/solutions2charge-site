// Çözümlerimiz: başlık şeridi ve altı çözümün kart ızgarası.
import { IletisimBandi, SayfaUst } from '../bilesen/Ortak'
import { foto } from '../veri'
import { CozumKartlari } from './Anasayfa'

export default function Cozumlerimiz() {
  return (
    <>
      <SayfaUst iz={[{ ad: 'Çözümlerimiz' }]} baslik="Uçtan uca entegre çözümler" foto={foto.sehir}
        aciklama="Farklı ihtiyaçlara yönelik kullanımı kolay ve dayanıklı şarj istasyonlarının yanında; kurulumdan bakıma, fizibilite çalışmasından markalamaya kadar uçtan uca çözümler sunuyoruz." />
      <section className="bolum sik">
        <div className="kap"><CozumKartlari /></div>
      </section>
      <IletisimBandi />
    </>
  )
}
