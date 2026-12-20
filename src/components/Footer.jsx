// Altbilgi: renkli logo, Hakkımızda / Ürünler / Çözümlerimiz bağlantı sütunları ve telif satırı.
import { Link } from 'react-router-dom'
import { cozumler, urunler } from '../data/site'
import { SagOk } from './Ikonlar'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="alt">
      <div className="alt-ic">
        <div className="alt-sut alt-logo"><img src="/upl/2022/10/logo-colored.svg" alt="Solutions to Charge" /></div>
        <div className="alt-sut">
          <h6 className="t-h6">Hakkımızda</h6>
          <Link to="/hakkimizda/">Biz Kimiz?</Link>
          <Link to="/iletisim/">İletişim</Link>
        </div>
        <div className="alt-sut alt-urun">
          <h6 className="t-h6">Ürünler</h6>
          {urunler.map((u) => <Link key={u.yol} to={u.yol}><span>{u.ad}</span><SagOk className="alt-ok" /></Link>)}
        </div>
        <div className="alt-sut">
          <h6 className="t-h6">Çözümlerimiz</h6>
          {cozumler.map((c) => <Link key={c.yol} to={c.yol}>{c.ad}</Link>)}
        </div>
      </div>
      <p className="alt-telif">Solutions to Charge © All rights reserved</p>
    </footer>
  )
}
