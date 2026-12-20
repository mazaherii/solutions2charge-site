// İletişim: iletişim kartları, form ve harita.
import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone, Printer, Send } from 'lucide-react'
import { iletisim } from '../../../src/data/site'
import { formGonder } from '../../../src/lib/formGonder'
import { Belir, SayfaUst } from '../bilesen/Ortak'
import { foto } from '../veri'
import './Kurumsal.css'

const YOL_TARIFI = 'https://maps.google.com/maps/dir//My+World+Gayrimenkul+Canan+Residence+%C5%9Eerifali+Hendem+Cd+No:54+34775+%C3%9Cmraniye%2F%C4%B0stanbul/@40.9981544,29.1439689,15z/data=!4m5!4m4!1m0!1m2!1m1!1s0x14cacf4c3ca44041:0x4adda165cec0784e'
const HARITA = 'https://maps.google.com/maps?q=Canan%20Residence%2C%20%C5%9Eerifali%20Mah.%20Hendem%20Cad.%20No%3A54%2C%20%C3%9Cmraniye%20%2F%20%C4%B0stanbul&t=m&z=15&output=embed&iwloc=near'

export default function Iletisim() {
  const [durum, setDurum] = useState(null)
  const [gonderiliyor, setGonderiliyor] = useState(false)

  const gonder = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    setGonderiliyor(true)
    const sonuc = await formGonder('iletisim', {
      'İsim Soyisim': f.get('isim'), 'E-posta': f.get('eposta'), Telefon: f.get('telefon'), Konu: f.get('konu'), Mesaj: f.get('mesaj'),
    })
    setGonderiliyor(false)
    setDurum(sonuc)
    if (sonuc.basarili) form.reset()
  }

  const kartlar = [
    { ikon: Phone, ad: 'Telefon', deger: iletisim.telefon, href: iletisim.telefonHref },
    { ikon: Mail, ad: 'E-posta', deger: iletisim.eposta, href: `mailto:${iletisim.eposta}` },
    { ikon: Printer, ad: 'Faks', deger: iletisim.fax },
    { ikon: MapPin, ad: 'Ofis adresi', deger: iletisim.adres.join(', '), href: YOL_TARIFI, dis: true, ek: 'Yol tarifi alın' },
  ]

  return (
    <>
      <SayfaUst iz={[{ ad: 'İletişim' }]} baslik="Bize ulaşmanın yolları" aciklama="Size uygun seçenek ile bize kolayca ulaşın." foto={foto.iletisim} />
      <section className="bolum sik il-ust">
        <div className="kap il-kartlar">
          {kartlar.map((k, i) => {
            const Ic = (
              <>
                <span className="il-ikon"><k.ikon /></span>
                <span className="il-ad">{k.ad}</span>
                <span className="il-deger">{k.deger}</span>
                {k.ek && <span className="ok-baglanti">{k.ek} <ArrowUpRight /></span>}
              </>
            )
            return (
              <Belir key={k.ad} gecikme={i * 70}>
                {k.href
                  ? <a className="il-kart" href={k.href} {...(k.dis ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{Ic}</a>
                  : <div className="il-kart">{Ic}</div>}
              </Belir>
            )
          })}
        </div>
      </section>

      <section className="bolum il-form-bolum">
        <div className="kap il-form-ic">
          <Belir className="il-form-kutu">
            <h2>İletişim formu</h2>
            <p className="il-aciklama">Sorularınızı veya detaylı bilgi almak istediğiniz konuyu bize iletebilirsiniz. Ayrıca sizi aramamızı isterseniz iletişim bilgilerinizi bırakmanız yeterli.</p>
            <form className="form" onSubmit={gonder}>
              <div className="form-ikili">
                <label><span>İsim soyisim*</span><input name="isim" type="text" required autoComplete="name" /></label>
                <label><span>E-posta adresi*</span><input name="eposta" type="email" required autoComplete="email" /></label>
              </div>
              <div className="form-ikili">
                <label><span>Telefon</span><input name="telefon" type="tel" autoComplete="tel" /></label>
                <label><span>Konu</span><input name="konu" type="text" placeholder="Şarj istasyonları" /></label>
              </div>
              <label><span>Mesajınız</span><textarea name="mesaj" rows="5" placeholder="Mesajınızı buraya yazabilirsiniz..." /></label>
              <button type="submit" className="dugme ana" disabled={gonderiliyor}>{gonderiliyor ? 'Gönderiliyor…' : <>Gönder <Send /></>}</button>
              {durum && <p className={`form-durum ${durum.basarili ? 'iyi' : 'kotu'}`} role="status">{durum.mesaj}</p>}
            </form>
          </Belir>
          <Belir className="il-harita" gecikme={100}>
            <iframe loading="lazy" src={HARITA} title="Canan Residence, Şerifali Mah. Hendem Cad. No:54, A2 – Ümraniye / İstanbul" />
          </Belir>
        </div>
      </section>
    </>
  )
}
