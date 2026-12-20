// Çözümlerimiz: altı çözümün sırayla, fotoğraflı ve maddeli anlatımı.
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { Belir, IletisimBandi, SayfaUst } from '../bilesen/Ortak'
import { cozumler, gorsel } from '../veri'
import './Cozum.css'

export default function Cozumlerimiz() {
  return (
    <>
      <SayfaUst iz={[{ ad: 'Çözümlerimiz' }]} baslik="Uçtan uca entegre çözümler"
        aciklama="Farklı ihtiyaçlara yönelik kullanımı kolay ve dayanıklı şarj istasyonlarının yanında; kurulumdan bakıma, fizibilite çalışmasından markalamaya kadar uçtan uca çözümler sunuyoruz.">
        <div className="cz-hizli">
          {cozumler.map((c) => <a key={c.yol} href={`#${c.yol.replaceAll('/', '')}`} className="cip gri">{c.no} {c.ad}</a>)}
        </div>
      </SayfaUst>

      <section className="bolum sik">
        <div className="kap cz-liste">
          {cozumler.map((c, i) => (
            <Belir key={c.yol} id={c.yol.replaceAll('/', '')} className={`cz-satir ${i % 2 ? 'ters' : ''}`}>
              <Link to={c.yol} className="foto cz-foto"><img src={gorsel(c.gorsel)} alt={c.ad} loading="lazy" /></Link>
              <div className="cz-metin">
                <span className="cz-no">{c.no}</span>
                <h2>{c.ad}</h2>
                <p className="cz-kisa">{c.kisa}</p>
                <ul className="onay-liste">{c.maddeler.map((m) => <li key={m}><Check /><span>{m}</span></li>)}</ul>
                <Link to={c.yol} className="dugme cizgili">Detaylı bilgi <ArrowRight /></Link>
              </div>
            </Belir>
          ))}
        </div>
      </section>
      <IletisimBandi />
    </>
  )
}
