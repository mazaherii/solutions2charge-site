// Sitenin ortak verisi: menü, çözümler, ürünler, iletişim bilgileri (canlı sitedeki metinlerle birebir).
export const iletisim = {
  telefon: '+90 216 594 90 90',
  telefonHref: 'tel:+902165949090',
  fax: '+90 216 594 90 20',
  eposta: 'info@solutions2charge.com',
  adres: ['Canan Residence', 'Şerifali Mah.Hendem Cad. No:54', 'A2 – Ümraniye / İstanbul'],
}

export const cozumler = [
  { yol: '/donanim/', ad: 'Donanım', ikon: '/upl/2023/05/hm-solut-1.png', maddeler: ['Son teknoloji ekipmanlar', 'AC/DC Şarj istasyonları', 'Tüm pazarlar için sertifikalı ürünler'] },
  { yol: '/proje-yonetimi/', ad: 'Proje Yönetimi', ikon: '/upl/2023/05/hm-solut-2.png', maddeler: ['Saha keşfi ve değerlendirme', 'Fizibilite çalışmaları ve örnek vaka', 'Teknik planlama hazırlığı', 'Kurumsal kimlik ve markalandırma'] },
  { yol: '/kurulum/', ad: 'Kurulum', ikon: '/upl/2023/05/hm-solut-3.png', maddeler: ['Yerleşim tasarımı', 'Altyapı ve kablolama', 'Cihaz kurulumu', 'Web tabanlı takip platformu'] },
  { yol: '/yonetim-platformu/', ad: 'Yönetim Platformu', ikon: '/upl/2023/05/hm-solut-4.png', maddeler: ['Şarj istasyonu veri yönetimi', 'Şarj noktası ve e-mobilite hizmet sağlayıcı entegrasyonu', 'Akıllı enerji yönetimi sunan SaaS platformu', 'Donanım esnekliği, entegrasyon olanakları ve açıklık (Açık API)'] },
  { yol: '/mobil-uygulama/', ad: 'Mobil Uygulama', ikon: '/upl/2023/05/hm-solut-5.png', maddeler: ['Ödeme', 'Faturalandırma', 'Erişim ve dolaşım', 'Kullanıcı ara yüzü'] },
  { yol: '/bakim-ve-onarim/', ad: 'Bakım ve Onarım', ikon: '/upl/2023/05/hm-solut-6.png', maddeler: ['Servis ve teknik destek', 'Önleyici bakım', 'Yedek parça tedariki'] },
]

export const urunler = [
  { yol: '/xcharge-c2eu-ac-sarj-istasyonu/', ad: 'XCharge C2EU AC Şarj İstasyonu' },
  { yol: '/xcharge-c6eu-akilli-dc-sarj-istasyonu/', ad: 'XCharge C6EU Smart DC Şarj İstasyonu' },
  { yol: '/xcharge-c7eu-ultra-hizli-sarj-istasyonu/', ad: 'XCharge C7EU Ultra-hızlı Şarj İstasyonu' },
  { yol: '/xcharge-batarya-entegreli-sarj-istasyonu-net-zero-series/', ad: 'XCharge Batarya Entegreli Şarj İstasyonu  Net Zero Series' },
]

export const menu = [
  { yol: '/', ad: 'Anasayfa' },
  { yol: '/cozumlerimiz/', ad: 'Çözümlerimiz', alt: cozumler },
  { yol: '/hakkimizda/', ad: 'Biz Kimiz?' },
  { yol: '/referanslarimiz/', ad: 'Referanslarımız' },
  { yol: '/kariyer/', ad: 'Kariyer' },
  { yol: '/iletisim/', ad: 'İletişim' },
]

// Canlı sitedeki İngilizce sürüm (dil seçicisi oraya götürür).
export const ingilizce = 'https://solutions2charge.com/en/'
