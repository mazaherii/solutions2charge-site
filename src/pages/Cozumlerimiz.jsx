// Çözümlerimiz: başlık şeridi ve altı çözümün gölgeli kartları (madde listesi + ikon + Detaylar bağlantısı).
import { Link } from 'react-router-dom'
import { cozumler } from '../data/site'
import { SayfaBasligi } from '../components/Ortak'
import './Cozumlerimiz.css'

export default function Cozumlerimiz() {
  return (
    <>
      <SayfaBasligi gorsel="/upl/2023/05/HE-2000x750-1.jpg" ince="Sürdürülebilir Gelecek İçin" kalin="Yenilikçi Enerji Çözümleri" />
      <section className="cz">
        <div className="kap cz-izgara">
          {cozumler.map((c) => (
            <div key={c.yol} className="cz-kart">
              <div className="cz-sol">
                <h2 className="cz-baslik"><Link to={c.yol}>{c.ad}</Link></h2>
                <ul className="cz-liste">{c.maddeler.map((m) => <li key={m}>{m}</li>)}</ul>
                <Link to={c.yol} className="cz-detay">Detaylar →</Link>
              </div>
              <div className="cz-sag"><img src={c.ikon} alt="" width="148" height="148" /></div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
