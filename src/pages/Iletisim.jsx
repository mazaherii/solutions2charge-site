// İletişim: mavi fotoğraflı başlık, telefon/faks/e-posta/adres kartları, iletişim formu ve harita.
import { useState } from 'react'
import { iletisim } from '../data/site'
import { formGonder } from '../lib/formGonder'
import { TelefonKisi, Faks, Zarf, HaritaIgne, Facebook, Instagram, Linkedin } from '../components/Ikonlar'
import './Iletisim.css'

const YOL_TARIFI = 'https://maps.google.com/maps/dir//My+World+Gayrimenkul+Canan+Residence+%C5%9Eerifali+Hendem+Cd+No:54+34775+%C3%9Cmraniye%2F%C4%B0stanbul/@40.9981544,29.1439689,15z/data=!4m5!4m4!1m0!1m2!1m1!1s0x14cacf4c3ca44041:0x4adda165cec0784e'
const HARITA = 'https://maps.google.com/maps?q=Canan%20Residence%3Cbr%3E%C5%9Eerifali%20Mah.Hendem%20Cad.%20No%3A54%3Cbr%3EA2%20%E2%80%93%20%C3%9Cmraniye%20%2F%20%C4%B0stanbul&t=m&z=15&output=embed&iwloc=near'

function Kart({ ikon, baslik, children, href, className = '', dis }) {
  const ic = (
    <>
      <span className="ik-ikon">{ikon}</span>
      <span className="ik-yazi"><h6 className="t-h6">{baslik}</h6><span className="ik-deger">{children}</span></span>
    </>
  )
  return href
    ? <a className={`ik-kart ${className}`} href={href} {...(dis ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{ic}</a>
    : <div className={`ik-kart ${className}`}>{ic}</div>
}

export default function Iletisim() {
  const [durum, setDurum] = useState(null)
  const [gonderiliyor, setGonderiliyor] = useState(false)

  const gonder = async (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setGonderiliyor(true)
    const sonuc = await formGonder('iletisim', {
      'İsim Soyisim': f.get('isim'), 'E-posta': f.get('eposta'), Konu: f.get('konu'), Mesaj: f.get('mesaj'),
    })
    setGonderiliyor(false)
    setDurum(sonuc)
    if (sonuc.basarili) e.target.reset()
  }

  return (
    <>
      <section className="ik-ust">
        <div className="ik-ust-ortu" />
        <div className="kap ik-ust-ic">
          <div className="ik-ust-satir">
            <div className="ik-ust-sol">
              <h2 className="ik-baslik t-h2">Bize ulaşmanın yolları</h2>
              <p className="ik-alt">Size uygun seçenek ile bize kolayca ulaşın.</p>
            </div>
            <div className="ik-ust-sag">
              <p className="ik-takip">Bizi takip edin</p>
              <div className="ik-sosyal">
                <a href="#" aria-label="Facebook" onClick={(e) => e.preventDefault()}><Facebook /></a>
                <a href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}><Instagram /></a>
                <a href="#" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}><Linkedin /></a>
              </div>
            </div>
          </div>
          <div className="ik-kartlar">
            <div className="ik-sutun">
              <Kart ikon={<TelefonKisi />} baslik="Telefon" href={iletisim.telefonHref} className="k-tel">{iletisim.telefon}</Kart>
              <Kart ikon={<Faks />} baslik="Fax" className="k-fax">{iletisim.fax}</Kart>
            </div>
            <div className="ik-sutun">
              <Kart ikon={<Zarf />} baslik="E-posta" href={`mailto:${iletisim.eposta}`} className="k-eposta">{iletisim.eposta}</Kart>
            </div>
            <div className="ik-sutun">
              <Kart ikon={<HaritaIgne />} baslik="Ofis Adresi ve yol tarifi" href={YOL_TARIFI} dis className="k-adres">
                {iletisim.adres.map((s) => <span key={s} className="ik-satir">{s}</span>)}
              </Kart>
            </div>
          </div>
        </div>
      </section>

      <section className="ik-form-bolum">
        <div className="kap ik-form-ic">
          <div className="ik-form-sol">
            <h3 className="ik-h3 t-h3">İletişim Formu</h3>
            <p className="ik-aciklama">Sorularınızı veya detaylı bilgi almak istediğiniz konuyu bize iletebilirsiniz. Ayrıca sizi aramamızı isterseniz iletişim bilgilerinizi bırakmanız yeterli.</p>
            <form className="ik-form" onSubmit={gonder}>
              <div className="ik-ikili">
                <label>İsim Soyisim*<input name="isim" type="text" placeholder="Alper Yüksel" required autoComplete="name" /></label>
                <label>Eposta Adresi*<input name="eposta" type="email" placeholder="isim@eposta.com" required autoComplete="email" /></label>
              </div>
              <label>Konu<input name="konu" type="text" placeholder="Şarj İstasyonları" /></label>
              <label>Mesajiniz<textarea name="mesaj" rows="4" placeholder="Mesajinizi buraya yazabilirsiniz..." /></label>
              <button type="submit" disabled={gonderiliyor}>Gönder</button>
              {durum && <p className={'ik-durum ' + (durum.basarili ? 'iyi' : 'kotu')} role="status">{durum.mesaj}</p>}
            </form>
          </div>
          <div className="ik-harita">
            <iframe loading="lazy" src={HARITA} title="Canan Residence, Şerifali Mah. Hendem Cad. No:54, A2 – Ümraniye / İstanbul" />
          </div>
        </div>
      </section>
    </>
  )
}
