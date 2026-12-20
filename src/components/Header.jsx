// Üst menü: mavi yapışkan şerit, Çözümlerimiz büyük açılır menüsü, dil ve telefon; mobilde hamburger menü.
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { menu, iletisim, ingilizce } from '../data/site'
import { AciSag, Dunya, Telefon } from './Ikonlar'
import './Header.css'

function DilSecici() {
  return (
    <div className="dil">
      <a href="#" className="dil-ad" onClick={(e) => e.preventDefault()}><Dunya className="dil-ikon" /><span> Türkçe</span></a>
      <div className="dil-menu"><a href={ingilizce}>English</a></div>
    </div>
  )
}

export default function Header() {
  const [acik, setAcik] = useState(false)
  const [altAcik, setAltAcik] = useState(false)
  const [megaKapali, setMegaKapali] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setAcik(false); setAltAcik(false); setMegaKapali(true) }, [pathname])

  return (
    <header className={'ust' + (acik ? ' ust-acik' : '')}>
      <div className="ust-ic">
        <Link to="/" className="ust-logo" aria-label="Solutions to Charge"><img src="/upl/2023/05/logo-white.svg" alt="Solutions to Charge" /></Link>
        <nav className="ust-nav">
          <ul>
            {menu.map((m) => (
              <li key={m.yol} className={m.alt ? 'mega-ogesi' + (megaKapali ? ' mega-kapali' : '') : ''} onMouseEnter={() => setMegaKapali(false)}>
                <NavLink to={m.yol} end className="ust-link">
                  <span className={m.alt ? 'aci' : ''}>{m.ad}</span>
                </NavLink>
                {m.alt && (
                  <div className="mega">
                    <div className="mega-kutu">
                      {m.alt.map((c) => (
                        <Link key={c.yol} to={c.yol} className="mega-hucre">
                          <h6 className="t-h6">{c.ad}</h6>
                          <span>Detaylar <AciSag className="mega-ok" /></span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="ust-sag">
          <DilSecici />
          <a href={iletisim.telefonHref} className="ust-tel"><Telefon className="tel-ikon" /> {iletisim.telefon}</a>
        </div>
        <div className="mob-dil"><DilSecici /></div>
        <button type="button" className={'hamburger' + (acik ? ' x' : '')} aria-label="Menü" aria-expanded={acik} onClick={() => setAcik(!acik)}>
          <span /><span /><span />
        </button>
      </div>
      <div className="mob-menu" hidden={!acik}>
        <ul>
          {menu.map((m) => (
            <li key={m.yol}>
              <div className="mob-satir">
                <NavLink to={m.yol} end>{m.ad}</NavLink>
                {m.alt && (
                  <button type="button" className={'mob-aci' + (altAcik ? ' acik' : '')} aria-label="Alt menü" onClick={() => setAltAcik(!altAcik)}><AciSag /></button>
                )}
              </div>
              {m.alt && altAcik && (
                <div className="mob-alt">
                  {m.alt.map((c) => <Link key={c.yol} to={c.yol}><h6 className="t-h6">{c.ad}</h6><span>Detaylar <AciSag className="mega-ok" /></span></Link>)}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
