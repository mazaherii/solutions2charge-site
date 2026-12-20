// Altbilgi: lacivert zemin, beyaz logo, bağlantı sütunları ve iletişim bilgileri.
import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Printer } from 'lucide-react'
import { iletisim } from '../../../src/data/site'
import { cozumler, urunKartlari } from '../veri'
import './Alt.css'

export default function Alt() {
  return (
    <footer className="alt">
      <div className="kap">
        <div className="alt-ust">
          <div className="alt-marka">
            <img src="/upl/2022/10/logo-colored.svg" alt="Solutions to Charge" width="190" height="50" />
            <p>Türkiye’nin elektrikli araç şarj istasyonları kurulumunda lider markası. 2018’den bu yana uçtan uca entegre çözümler.</p>
          </div>
          <div className="alt-sut">
            <h3>Çözümlerimiz</h3>
            {cozumler.map((c) => <Link key={c.yol} to={c.yol}>{c.ad}</Link>)}
          </div>
          <div className="alt-sut">
            <h3>Ürünler</h3>
            {urunKartlari.map((u) => <Link key={u.yol} to={u.yol}>{u.ad} <span>{u.tur}</span></Link>)}
          </div>
          <div className="alt-sut">
            <h3>Kurumsal</h3>
            <Link to="/hakkimizda/">Biz Kimiz?</Link>
            <Link to="/referanslarimiz/">Referanslarımız</Link>
            <Link to="/kariyer/">Kariyer</Link>
            <Link to="/iletisim/">İletişim</Link>
          </div>
          <div className="alt-sut alt-iletisim">
            <h3>İletişim</h3>
            <a href={iletisim.telefonHref}><Phone /> {iletisim.telefon}</a>
            <span><Printer /> {iletisim.fax}</span>
            <a href={`mailto:${iletisim.eposta}`}><Mail /> {iletisim.eposta}</a>
            <span><MapPin /> <span>{iletisim.adres.join(', ')}</span></span>
          </div>
        </div>
        <div className="alt-telif">
          <span>© {new Date().getFullYear()} Solutions to Charge. Tüm hakları saklıdır.</span>
          <span>XCharge, Brugg ve Ensto Türkiye distribütörü</span>
        </div>
      </div>
    </footer>
  )
}
