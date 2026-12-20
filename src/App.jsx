// Yönlendirme ve ortak iskelet: üst menü, içerik, altbilgi.
import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Anasayfa from './pages/Anasayfa'
import Cozumlerimiz from './pages/Cozumlerimiz'
import CozumSayfa from './pages/CozumSayfa'
import Hakkimizda from './pages/Hakkimizda'
import Referanslarimiz from './pages/Referanslarimiz'
import Kariyer from './pages/Kariyer'
import Iletisim from './pages/Iletisim'
import UrunSayfa from './pages/UrunSayfa'
import { cozumler, urunler } from './data/site'

function KaydirmaYonet() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <KaydirmaYonet />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Anasayfa />} />
          <Route path="/cozumlerimiz/" element={<Cozumlerimiz />} />
          {cozumler.map((c) => <Route key={c.yol} path={c.yol} element={<CozumSayfa />} />)}
          {urunler.map((u) => <Route key={u.yol} path={u.yol} element={<UrunSayfa />} />)}
          <Route path="/hakkimizda/" element={<Hakkimizda />} />
          <Route path="/referanslarimiz/" element={<Referanslarimiz />} />
          <Route path="/kariyer/" element={<Kariyer />} />
          <Route path="/iletisim/" element={<Iletisim />} />
          <Route path="*" element={<Anasayfa />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
