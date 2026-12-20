// v2'ye özgü veri: yeni görseller, çözüm ve ürün özetleri. Asıl içerik ../../src/data altında, kök sürümle ortak.
import { cozumler as kokCozumler } from '../../src/data/site'

// Görseller: eski sitenin kendi fotoğrafları (/upl, yayında /s2c/upl).
export const foto = {
  manset1: '/upl/2023/05/slider-new-1.jpeg',
  manset2: '/upl/2023/05/slider-new-2.jpeg',
  sehir: '/upl/2023/05/HE-2000x750-1.jpg',
  dijital: '/upl/2023/05/HE2-2000x750-1.jpg',
  istasyonlar: '/upl/2023/05/HE3-2000x750-1.jpg',
  iletisim: '/upl/2023/07/S2C-Iletisim-2000x750-1.jpg',
  arac: '/upl/2023/05/G1-540x460-1.jpg',
  sarj: '/upl/2023/05/G2-540x460-1.jpg',
  veri: '/upl/2023/05/G3-540x460-1.jpg',
  ag: '/upl/2023/05/G4-540x460-1.jpg',
  kurulum: '/upl/2022/10/ins-colored-1.jpg',
  bakim: '/upl/2022/10/ins-colored-2.jpg',
}

const ozet = {
  '/donanim/': { banner: foto.manset1, kisa: 'Dünyanın lider markalarından, tüm pazarlar için sertifikalı AC/DC şarj istasyonları.' },
  '/proje-yonetimi/': { banner: foto.istasyonlar, kisa: 'Saha keşfinden fizibiliteye, teknik planlamadan markalandırmaya kadar her adım planlı.' },
  '/kurulum/': { banner: foto.sehir, gorsel: foto.kurulum, kisa: 'Yerleşim tasarımı, altyapı, kablolama ve cihaz kurulumu tek ekipten.' },
  '/yonetim-platformu/': { banner: foto.dijital, kisa: 'Akıllı enerji yönetimi ve açık API ile esnek SaaS yönetim platformu.' },
  '/mobil-uygulama/': { banner: foto.iletisim, kisa: 'Ödeme, faturalandırma, erişim ve dolaşım; kurumunuza göre kurgulanan uygulama.' },
  '/bakim-ve-onarim/': { banner: foto.manset2, gorsel: foto.bakim, kisa: 'Önleyici bakım, servis, teknik destek ve orijinal yedek parça tedariki.' },
}

export const cozumler = kokCozumler.map((c, i) => ({ ...c, no: String(i + 1).padStart(2, '0'), ...ozet[c.yol] }))

export const urunKartlari = [
  { yol: '/xcharge-c2eu-ac-sarj-istasyonu/', ad: 'XCharge C2EU', tur: 'AC Şarj İstasyonu', img: '/upl/2022/07/C2EU-2.png',
    ozet: 'Konut, AVM ve ofis otoparkları için kullanıcı dostu, renkli ekranlı AC şarj.', cipler: ['3,7 – 22 kW', 'Tip 2', 'Red Dot 2016'] },
  { yol: '/xcharge-c6eu-akilli-dc-sarj-istasyonu/', ad: 'XCharge C6EU', tur: 'Akıllı DC Şarj İstasyonu', img: '/upl/2022/07/c6eu-1.png',
    ozet: 'Tüm araç tipleriyle uyumlu, ödüllü ve çok yönlü bağımsız DC hızlı şarj.', cipler: ['200 kW', 'CCS2', 'Yük yönetimi'] },
  { yol: '/xcharge-c7eu-ultra-hizli-sarj-istasyonu/', ad: 'XCharge C7EU', tur: 'Ultra-hızlı Şarj İstasyonu', img: '/upl/2025/02/c7-prodd.jpg',
    ozet: "Kompakt tasarımda 400 kW'a kadar çıkış, HD reklam ekranı ve dokunmatik HMI.", cipler: ['400 kW', '200 – 1000 Vdc', '21,5" ekran'] },
  { yol: '/xcharge-batarya-entegreli-sarj-istasyonu-net-zero-series/', ad: 'XCharge Net Zero', tur: 'Batarya Entegreli Şarj İstasyonu', img: '/upl/2022/07/Battery-integrated-Charger-Net-Zero-Series-2.jpg',
    ozet: 'Sınırlı güçte bile hızlı şarj: çift yönlü bataryaya entegre DC şarj cihazı.', cipler: ['233 / 466 kWh', '210 kW', 'B2G'] },
]

export const sayilar = [
  { hedef: 1000, ek: '+', ad: 'Şarj istasyonu kurulumu' },
  { hedef: 320, ek: '+', ad: 'Yönetilen proje' },
  { hedef: 24, ek: '+', ad: 'Hizmet verilen kurum' },
  { hedef: 2018, ek: '', ad: 'Yılından beri sahada', yil: true },
]

export const markalar = ['xcharge', 'virta-orj-color', 'zes', 'opet', 'turkcell', 'enspire', 'han-enerji', 'ozel-otopark', 'solar', 'uklc']
  .map((a) => ({ ad: a, src: `/upl/2022/07/${a}-s.png` }))

export const surec = [
  { ad: 'Keşif ve fizibilite', metin: 'Sahayı inceler, ihtiyacı ve gerçekleştirilebilirliği örnek vakalarla değerlendiririz.' },
  { ad: 'Proje ve tasarım', metin: 'Yerleşimi, teknik planı ve markalandırmayı işletmenize göre hazırlarız.' },
  { ad: 'Kurulum', metin: 'Altyapı, kablolama ve cihaz montajını güvenliği öne alarak tamamlarız.' },
  { ad: 'Yönetim ve bakım', metin: 'Platform, mobil uygulama ve önleyici bakımla istasyonlarınızı kesintisiz çalıştırırız.' },
]
