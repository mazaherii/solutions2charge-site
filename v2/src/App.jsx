// s2c2 yolları: kök sürümle aynı adresler, tek dil (Türkçe).
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Ust from './bilesen/Ust'
import Alt from './bilesen/Alt'
import Anasayfa from './sayfa/Anasayfa'
import Cozumlerimiz from './sayfa/Cozumlerimiz'
import CozumSayfa from './sayfa/CozumSayfa'
import Hakkimizda from './sayfa/Hakkimizda'
import Referanslar from './sayfa/Referanslar'
import Kariyer from './sayfa/Kariyer'
import Iletisim from './sayfa/Iletisim'
import UrunSayfa from './sayfa/UrunSayfa'
import Bulunamadi from './sayfa/Bulunamadi'
import { cozumler, urunKartlari } from './veri'

const basliklar = {
  '/': 'Solutions to Charge – Elektrikli Araç Şarj Çözümleri',
  '/cozumlerimiz/': 'Çözümlerimiz – Solutions to Charge',
  '/hakkimizda/': 'Biz Kimiz? – Solutions to Charge',
  '/referanslarimiz/': 'Referanslarımız – Solutions to Charge',
  '/kariyer/': 'Kariyer – Solutions to Charge',
  '/iletisim/': 'İletişim – Solutions to Charge',
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    const c = cozumler.find((x) => x.yol === pathname)
    const u = urunKartlari.find((x) => x.yol === pathname)
    document.title = basliklar[pathname] || (c ? `${c.ad} – Solutions to Charge` : u ? `${u.ad} ${u.tur} – Solutions to Charge` : 'Solutions to Charge')
  }, [pathname, hash])

  return (
    <>
      <a href="#icerik" className="sr">İçeriğe geç</a>
      <Ust />
      <main id="icerik">
        <Routes>
          <Route path="/" element={<Anasayfa />} />
          <Route path="/cozumlerimiz/" element={<Cozumlerimiz />} />
          {cozumler.map((c) => <Route key={c.yol} path={c.yol} element={<CozumSayfa />} />)}
          <Route path="/hakkimizda/" element={<Hakkimizda />} />
          <Route path="/referanslarimiz/" element={<Referanslar />} />
          <Route path="/kariyer/" element={<Kariyer />} />
          <Route path="/iletisim/" element={<Iletisim />} />
          {urunKartlari.map((u) => <Route key={u.yol} path={u.yol} element={<UrunSayfa />} />)}
          <Route path="*" element={<Bulunamadi />} />
        </Routes>
      </main>
      <Alt />
    </>
  )
}
