// Kariyer: ekip fotoğrafı, neden S2C ve PDF özgeçmiş yükleme alanı.
import { useRef, useState } from 'react'
import { Check, FileText, Upload } from 'lucide-react'
import { Belir, SayfaUst } from '../bilesen/Ortak'
import { gorsel } from '../veri'
import './Kurumsal.css'

const EN_FAZLA = 5 * 1024 * 1024

export default function Kariyer() {
  const [dosya, setDosya] = useState(null)
  const [durum, setDurum] = useState(null)
  const [gonderiliyor, setGonderiliyor] = useState(false)
  const [surukle, setSurukle] = useState(false)
  const girdi = useRef(null)

  const sec = (f) => {
    setDurum(null)
    if (!f) return setDosya(null)
    if (f.type !== 'application/pdf' && !/\.pdf$/i.test(f.name)) return setDurum({ basarili: false, mesaj: 'Yalnızca PDF dosyası yükleyebilirsiniz.' })
    if (f.size > EN_FAZLA) return setDurum({ basarili: false, mesaj: 'Dosya 5 MB’tan büyük olamaz.' })
    setDosya(f)
  }

  const gonder = async (e) => {
    e.preventDefault()
    if (!dosya) return setDurum({ basarili: false, mesaj: 'Lütfen bir dosya seçin.' })
    setGonderiliyor(true)
    try {
      const veri = new FormData()
      veri.append('tur', 'kariyer')
      veri.append('cv', dosya)
      const y = await fetch(`${import.meta.env.BASE_URL}api/kariyer.php`, { method: 'POST', body: veri })
      const j = await y.json().catch(() => ({}))
      if (y.ok && j.success) { setDurum({ basarili: true, mesaj: 'Özgeçmişiniz bize ulaştı. Teşekkür ederiz.' }); setDosya(null) }
      else setDurum({ basarili: false, mesaj: j.error || 'Gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.' })
    } catch {
      setDurum({ basarili: false, mesaj: 'Gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.' })
    }
    setGonderiliyor(false)
  }

  return (
    <>
      <SayfaUst iz={[{ ad: 'Kariyer' }]} baslik="Şarj çözümleriyle profesyonel yaşamınızı dönüştürün"
        aciklama="Sizinle tanışmaktan büyük heyecan duyuyoruz!" foto={gorsel('ekip')} />
      <section className="bolum sik">
        <div className="kap kr-ic">
          <Belir>
            <div className="ust-etiket">Başvuru</div>
            <h2 className="b-baslik orta">Solutions to Charge ile profesyonel kariyerinize başlamak için özgeçmişinizi gönderin.</h2>
            <ul className="onay-liste kr-liste">
              <li><Check /><span>Türkiye’de e-mobilitenin öncü ekibinde yer alın.</span></li>
              <li><Check /><span>Dünyanın lider şarj teknolojileriyle çalışın.</span></li>
              <li><Check /><span>Sürdürülebilir bir geleceğin altyapısını birlikte kuralım.</span></li>
            </ul>
          </Belir>
          <Belir as="form" className="kr-form" onSubmit={gonder} gecikme={100}>
            <h3>Özgeçmişinizi buradan yükleyebilirsiniz</h3>
            <label
              className={`kr-alan ${surukle ? 'surukle' : ''} ${dosya ? 'dolu' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setSurukle(true) }}
              onDragLeave={() => setSurukle(false)}
              onDrop={(e) => { e.preventDefault(); setSurukle(false); sec(e.dataTransfer.files[0]) }}
            >
              <input ref={girdi} type="file" name="cv" accept="application/pdf,.pdf" className="sr" onChange={(e) => sec(e.target.files[0])} />
              {dosya
                ? <><FileText /><b>{dosya.name}</b><small>{(dosya.size / 1024 / 1024).toFixed(1)} MB · değiştirmek için tıklayın</small></>
                : <><Upload /><b>PDF dosyanızı sürükleyin ya da seçin</b><small>PDF formatında en fazla 5 MB</small></>}
            </label>
            <button type="submit" className="dugme ana" disabled={gonderiliyor}>{gonderiliyor ? 'Gönderiliyor…' : 'Gönder'}</button>
            {durum && <p className={`form-durum ${durum.basarili ? 'iyi' : 'kotu'}`} role="status">{durum.mesaj}</p>}
          </Belir>
        </div>
      </section>
    </>
  )
}
