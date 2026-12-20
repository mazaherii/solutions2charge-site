// Kariyer: başlık şeridi ve PDF özgeçmiş yükleme formu.
import { useState } from 'react'
import { Onay } from '../components/Ikonlar'
import './Kariyer.css'

const EN_FAZLA = 5 * 1024 * 1024

export default function Kariyer() {
  const [durum, setDurum] = useState(null)
  const [gonderiliyor, setGonderiliyor] = useState(false)

  const gonder = async (e) => {
    e.preventDefault()
    const dosya = e.currentTarget.elements.cv.files[0]
    if (!dosya) return setDurum({ basarili: false, mesaj: 'Lütfen bir dosya seçin.' })
    if (dosya.type !== 'application/pdf' && !/\.pdf$/i.test(dosya.name)) return setDurum({ basarili: false, mesaj: 'Yalnızca PDF dosyası yükleyebilirsiniz.' })
    if (dosya.size > EN_FAZLA) return setDurum({ basarili: false, mesaj: 'Dosya 5 MB’tan büyük olamaz.' })
    setGonderiliyor(true)
    try {
      const veri = new FormData()
      veri.append('tur', 'kariyer')
      veri.append('cv', dosya)
      const y = await fetch(`${import.meta.env.BASE_URL}api/kariyer.php`, { method: 'POST', body: veri })
      const j = await y.json().catch(() => ({}))
      setDurum(y.ok && j.success
        ? { basarili: true, mesaj: 'Özgeçmişiniz bize ulaştı. Teşekkür ederiz.' }
        : { basarili: false, mesaj: j.error || 'Gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.' })
      if (y.ok && j.success) e.target.reset()
    } catch {
      setDurum({ basarili: false, mesaj: 'Gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.' })
    }
    setGonderiliyor(false)
  }

  return (
    <>
      <section className="kr-ust">
        <div className="sb-ortu" style={{ opacity: 0.74, mixBlendMode: 'luminosity' }} />
        <div className="kr-ust-ic">
          <h3 className="kr-baslik t-h3"><span className="ince">Şarj Çözümleriyle</span><span>Profesyonel Yaşamınızı Dönüştürün</span></h3>
          <p className="kr-alt">Sizinle tanışmaktan büyük heyecan duyuyoruz!</p>
        </div>
      </section>
      <section className="kr-form-bolum">
        <div className="kap kr-ic">
          <h5 className="kr-h5">Solutions to Charge ile profesyonel kariyerinize başlamak için özgeçmişinizi gönderin.</h5>
          <div className="kr-satir">
            <div className="kr-sol">
              <h6 className="kr-h6">Özgeçmişinizi buradan yükleyebilirsiniz. (PDF)</h6>
              <div className="kr-not">(PDF formatında en fazla 5 MB boyutunda dosya yükleyebilirsiniz.)</div>
            </div>
            <form className="kr-form" onSubmit={gonder}>
              <input type="file" name="cv" accept="application/pdf,.pdf" aria-label="Özgeçmiş (PDF)" />
              <button type="submit" disabled={gonderiliyor}><Onay /> Gönder</button>
              {durum && <p className={'kr-durum ' + (durum.basarili ? 'iyi' : 'kotu')} role="status">{durum.mesaj}</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
