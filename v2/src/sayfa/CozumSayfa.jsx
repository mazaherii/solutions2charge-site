// Çözüm detay şablonu: başlık, maddeler, metin; Donanım'da ürünler, Kurulum'da ek kart; altta diğer çözümler.
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { cozumMetin } from '../../../src/data/cozumMetin'
import { Belir, BolumBaslik, IletisimBandi, SayfaUst } from '../bilesen/Ortak'
import { cozumler, urunKartlari } from '../veri'
import { UrunKarti } from './Anasayfa'
import CozumIkon from '../bilesen/CozumIkon'
import './Cozum.css'

const ekGorsel = { kurulum: '/upl/2022/10/ins-colored-1.jpg', 'bakim-ve-onarim': '/upl/2022/10/ins-colored-2.jpg' }

export default function CozumSayfa() {
  const { pathname } = useLocation()
  const c = cozumler.find((x) => pathname.startsWith(x.yol)) || cozumler[0]
  const anahtar = c.yol.replaceAll('/', '')
  let paragraflar = cozumMetin[anahtar]
  const kurulumKart = anahtar === 'kurulum' ? paragraflar[paragraflar.length - 1] : null
  if (kurulumKart) paragraflar = paragraflar.slice(0, -1)
  const digerleri = cozumler.filter((x) => x.yol !== c.yol)

  return (
    <>
      <SayfaUst iz={[{ ad: 'Çözümlerimiz', yol: '/cozumlerimiz/' }, { ad: c.ad }]} baslik={c.ad} aciklama={c.kisa} foto={c.banner} />

      <section className="bolum sik">
        <div className="kap cd-ic">
          <Belir className="cd-yan">
            <div className="cd-kutu">
              <h2>Neler sunuyoruz?</h2>
              <ul className="onay-liste">{c.maddeler.map((m) => <li key={m}><Check /><span>{m}</span></li>)}</ul>
              <Link to="/iletisim/" className="dugme ana">Teklif alın <ArrowRight /></Link>
            </div>
          </Belir>
          <Belir className="cd-metin" gecikme={100}>
            {paragraflar.map((p, i) => <p key={i} className={i === 0 ? 'giris' : ''}>{p}</p>)}
          </Belir>
        </div>
      </section>

      {anahtar === 'donanim' && (
        <section className="bolum gri">
          <div className="kap">
            <BolumBaslik etiket="Ürün portföyü" baslik="XCharge şarj istasyonları" orta />
            <div className="urun-izgara">{urunKartlari.map((u, i) => <UrunKarti key={u.yol} u={u} i={i} />)}</div>
          </div>
        </section>
      )}

      {kurulumKart && (
        <section className="bolum gri">
          <div className="kap cd-ek">
            <Belir className="foto cd-ek-foto"><img src={ekGorsel.kurulum} alt="Şarj istasyonu kurulumu" loading="lazy" /></Belir>
            <Belir className="cd-ek-metin" gecikme={100}>
              <div className="ust-etiket">Şarj istasyonu kurulumu</div>
              <h2 className="b-baslik orta">Satıştan bakıma, tek muhatap</h2>
              <p className="b-aciklama">{kurulumKart}</p>
            </Belir>
          </div>
        </section>
      )}

      {anahtar === 'bakim-ve-onarim' && (
        <section className="bolum gri">
          <div className="kap"><Belir className="foto cd-genis-foto"><img src={ekGorsel['bakim-ve-onarim']} alt="Bakım ve onarım" loading="lazy" /></Belir></div>
        </section>
      )}

      <section className="bolum">
        <div className="kap">
          <BolumBaslik etiket="Diğer çözümler" baslik="Uçtan uca yanınızdayız" orta
            sag={<Link to="/cozumlerimiz/" className="dugme cizgili">Tüm çözümler <ArrowRight /></Link>} />
          <div className="cd-diger">
            {digerleri.map((x, i) => (
              <Belir key={x.yol} gecikme={i * 60}>
                <Link to={x.yol} className="cd-diger-kart">
                  <span className="cd-diger-ikon"><CozumIkon ad={x.yol.replaceAll('/', '')} /></span>
                  <span><small>{x.no}</small><b>{x.ad}</b></span>
                  <ArrowRight className="cd-diger-ok" />
                </Link>
              </Belir>
            ))}
          </div>
        </div>
      </section>
      <IletisimBandi />
    </>
  )
}
