// Üst menü: yapışkan, açık zemin; Çözümler ve Ürünler için açılır panel, mobilde tam ekran menü.
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, Globe, Menu, Phone, X } from 'lucide-react'
import { iletisim, ingilizce } from '../../../src/data/site'
import { cozumler, urunKartlari } from '../veri'
import CozumIkon from './CozumIkon'
import './Ust.css'

const LOGO = '/upl/2023/05/logo-white.svg'

function Acilir({ ad, yol, children, genis }) {
  return (
    <div className="ust-acilir">
      <NavLink to={yol} className="ust-link">{ad} <ChevronDown className="ust-ok" /></NavLink>
      <div className={`ust-panel ${genis ? 'genis' : ''}`}>{children}</div>
    </div>
  )
}

// Dil seçimi: site Türkçe; English canlı sitenin İngilizce sürümüne gider.
function Dil({ mobil }) {
  return (
    <div className={`ust-dil ${mobil ? 'mobil' : ''}`}>
      <button type="button" className="ust-dil-dugme" aria-haspopup="true"><Globe /> Türkçe <ChevronDown className="ust-ok" /></button>
      <div className="ust-dil-panel">
        <span className="secili">Türkçe</span>
        <a href={ingilizce} target="_blank" rel="noopener noreferrer">English</a>
      </div>
    </div>
  )
}

export default function Ust() {
  const { pathname } = useLocation()
  const [acik, setAcik] = useState(false)
  const [kaydi, setKaydi] = useState(false)
  // Bir bağlantıya tıklanınca açılır panel, imleç menüden çıkana kadar kapalı kalır.
  const [kapat, setKapat] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    setAcik(false)
    if (navRef.current?.matches(':hover')) setKapat(true)
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }, [pathname])
  useEffect(() => {
    const k = () => setKaydi(window.scrollY > 8)
    k()
    window.addEventListener('scroll', k, { passive: true })
    return () => window.removeEventListener('scroll', k)
  }, [])
  useEffect(() => { document.body.style.overflow = acik ? 'hidden' : '' }, [acik])

  return (
    <header className={`ust ${kaydi ? 'kaydi' : ''} ${acik ? 'menu-acik' : ''} ${kapat ? 'kapat' : ''}`}>
      <div className="kap ust-ic">
        <Link to="/" className="ust-logo" aria-label="Solutions to Charge anasayfa"><img src={LOGO} alt="Solutions to Charge" width="168" height="44" /></Link>

        <nav ref={navRef} className="ust-menu" aria-label="Ana menü" onMouseLeave={() => setKapat(false)}>
          <Acilir ad="Çözümlerimiz" yol="/cozumlerimiz/" genis>
            <div className="up-izgara">
              {cozumler.map((c) => (
                <Link key={c.yol} to={c.yol} className="up-cozum">
                  <span className="up-ikon"><CozumIkon ad={c.yol.replaceAll('/', '')} /></span>
                  <span><b>{c.ad}</b><small>{c.kisa}</small></span>
                </Link>
              ))}
            </div>
            <Link to="/cozumlerimiz/" className="ok-baglanti up-tumu">Tüm çözümler <ArrowRight /></Link>
          </Acilir>
          <Acilir ad="Ürünler" yol="/donanim/">
            {urunKartlari.map((u) => (
              <Link key={u.yol} to={u.yol} className="up-urun">
                <span className="up-urun-gorsel"><img src={u.img} alt="" loading="lazy" /></span>
                <span><b>{u.ad}</b><small>{u.tur}</small></span>
              </Link>
            ))}
          </Acilir>
          <NavLink to="/hakkimizda/" className="ust-link">Biz Kimiz?</NavLink>
          <NavLink to="/referanslarimiz/" className="ust-link">Referanslar</NavLink>
          <NavLink to="/kariyer/" className="ust-link">Kariyer</NavLink>
          <NavLink to="/iletisim/" className="ust-link">İletişim</NavLink>
        </nav>

        <div className="ust-sag">
          <Dil />
          <a href={iletisim.telefonHref} className="ust-tel"><Phone /> {iletisim.telefon}</a>
          <Link to="/iletisim/" className="dugme beyaz kucuk ust-teklif">Teklif alın</Link>
          <button type="button" className="ust-burger" aria-label={acik ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={acik} onClick={() => setAcik((a) => !a)}>
            {acik ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div className="mobil-menu" hidden={!acik}>
        <div className="kap">
          <p className="mm-etiket">Çözümlerimiz</p>
          <div className="mm-cozumler">
            {cozumler.map((c) => <Link key={c.yol} to={c.yol}><span className="mm-no">{c.no}</span>{c.ad}</Link>)}
          </div>
          <p className="mm-etiket">Ürünler</p>
          <div className="mm-cozumler">
            {urunKartlari.map((u) => <Link key={u.yol} to={u.yol}>{u.ad}<small>{u.tur}</small></Link>)}
          </div>
          <div className="mm-ana">
            <Link to="/">Anasayfa</Link>
            <Link to="/hakkimizda/">Biz Kimiz?</Link>
            <Link to="/referanslarimiz/">Referanslar</Link>
            <Link to="/kariyer/">Kariyer</Link>
            <Link to="/iletisim/">İletişim</Link>
          </div>
          <div className="mm-dil"><Globe /> <b>Türkçe</b><a href={ingilizce} target="_blank" rel="noopener noreferrer">English</a></div>
          <div className="mm-alt">
            <Link to="/iletisim/" className="dugme ana">Teklif alın <ArrowRight /></Link>
            <a href={iletisim.telefonHref} className="dugme cizgili"><Phone /> {iletisim.telefon}</a>
          </div>
        </div>
      </div>
    </header>
  )
}
