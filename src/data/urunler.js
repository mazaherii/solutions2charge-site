// Dört XCharge ürün sayfasının içeriği: canlı sitedeki bölüm sırası, metinler ve medya aynen.
import { ozellik } from './urunOzellik'

const U = '/upl/2025/02/'
const kart = {
  c2: { yol: '/xcharge-c2eu-ac-sarj-istasyonu/', ad: 'XCharge C2EU AC Şarj İstasyonu', img: '/upl/2022/07/c2eu-1.jpg' },
  c6: { yol: '/xcharge-c6eu-akilli-dc-sarj-istasyonu/', ad: 'XCharge C6EU DC Şarj İstasyonu', img: '/upl/2022/07/c6eu-1.png' },
  c6b: { yol: '/xcharge-c6eu-akilli-dc-sarj-istasyonu/', ad: 'XCharge C6EU DC Şarj İstasyonu', img: '/upl/2022/07/XCharge-C6EU-Smart-DC-Charging-Station.png' },
  c7: { yol: '/xcharge-c7eu-ultra-hizli-sarj-istasyonu/', ad: 'XCharge C7EU Ultra hızlı Şarj İstasyonu', img: U + 'c7eu-1.jpg' },
  nz: { yol: '/xcharge-batarya-entegreli-sarj-istasyonu-net-zero-series/', ad: 'XCharge Şarj İstasyonu Net Zero Serisi', img: '/upl/2022/07/Battery-integrated-Charger-Net-Zero-Series-2.jpg' },
}
const pazarlama = 'Renkler, logolar ve LED ışıklarla tamamen özelleştirilebilir markalama seçenekleri.'

export const urunSayfalari = {
  '/xcharge-c2eu-ac-sarj-istasyonu/': {
    baslik: 'XCharge C2EU AC Şarj İstasyonu',
    bloklar: [
      { tip: 'ust', zemin: 'mavi', satirlar: [{ t: 'C2EU AC', kalin: false }, { t: 'Şarj İstasyonu', kalin: true }],
        aciklama: 'Red Dot award 2016 : Best of the Best', odulBuyuk: '/upl/2022/07/winner-2.png', gorsel: '/upl/2022/07/orj-slide-PNG.png' },
      { tip: 'pdf', href: '#' },
      { tip: 'teknik', h4: 'Teknik Bilgiler',
        p: 'Kendinden kablolu ve renkli bilgi ekranı sayesinde kullanıcı dostudur.Konut , AVM ve ofis otoparkları için uygundur.Hem açık hem de kapalı alanlarda kullanılabilir.',
        liste: ['Tip 2 kablo', 'Özelleştirilebilir ekran', '3,7kw- 7,4 kw veya 11-22 kw çıkış gücü', 'OCPP platformuyla kolay entegre', 'Opsiyonel kişiselleştirme seçeneği'],
        gorsel: '/upl/2022/07/C2EU-3.png' },
      { tip: 'ozellik', veri: ozellik.c2, duz: true },
      { tip: 'diger', urunler: [kart.c6, kart.c7, kart.nz] },
    ],
  },

  '/xcharge-c6eu-akilli-dc-sarj-istasyonu/': {
    baslik: 'XCharge C6EU Akıllı DC Şarj İstasyonu',
    bloklar: [
      { tip: 'ust', satirlar: [{ t: 'XCharge C6EU', kalin: false, ayni: true }, { t: 'Akıllı DC Şarj İstasyonu', kalin: true }],
        aciklama: 'Ödüllü C6EU, kullanıcı dostu ve tüm araç tipleriyle uyumlu, çok yönlü, bağımsız bir DC hızlı şarj cihazıdır.',
        etiket: 'c6', ikonlar: [{ id: '6ecfbba', deger: '200 kW', etiket: 'Maximum Output Power' }, { id: '7eee4ac', deger: 'Output Voltage', etiket: 'Maximum Output Power' }],
        odul: U + 'c6_award.png', video: U + 'c6_banner.mp4' },
      { tip: 'pdf', href: U + 'C6EU-Data-Sheet.pdf' },
      { tip: 'giris', genis: true, h4: 'Güçlü bir şarj çözümü', p: "Kompakt. Etkili. Güvenilir. Dünya çapında 25'ten fazla ülkede kanıtlanmış ve test edilmiştir." },
      { tip: 'video', src: U + 'c6_v1.mp4', oran: '1220 / 813' },
      { tip: 'kartlar', kartlar: [
        { video: U + 'c6_v2.mp4', h3: 'Görselleştirilmiş Şarj', p: '50 LED ışık şarj durumunu gösterir ve yetersiz aydınlatılmış ortamlarda görünürlüğü artırır.', ust: 140 },
        { img: U + 'c6_v3.webp', h3: 'Optimize Edilmiş Soğutma', p: 'Z şeklindeki rüzgar kanalı, döner hava akışını önler ve verimliliği artırır.', ust: 450 },
      ], pad: [10, 50] },
      { tip: 'bant', video: U + 'c6_v4.mp4', h3: 'Uzun Ömürlü', p: 'En zorlu koşullarda test edilmiş ve kanıtlanmıştır.', ust: 206, sol: 60, pad: [10, 107] },
      { tip: 'giris', h4: 'Özelleştirilebilir Pazarlama', p: pazarlama, ust: 0 },
      { tip: 'video', src: U + 'c6_v5.mp4', oran: '1220 / 686' },
      { tip: 'acikKartlar', kartlar: [
        { img: U + 'picIntro_c6_5.png', h3: 'Kimlik Doğrulama Seçenekleri', p: 'Kredi kartı ile yapılandırılabilir\nterminali ve RFID okuyucu.', genislik: 496 },
        { img: U + 'prz.jpg', h3: 'Evrensel Uyumluluk', p: 'CCS2 konnektörleri ile donatılmış ve isteğe bağlı CHAdeMO konnektörleri sunan C6EU, evrensel uyumluluk sağlar.', genislik: 744 },
      ] },
      { tip: 'giris', h4: 'Yüksek Ölçeklenebilirlik', p: 'Donanımınızı özel altyapı kısıtlamalarınıza göre uyarlayın.', ust: 0 },
      { tip: 'gorselBant', img: U + 'c6_v7.png', h3: 'Akıllı Yük Yönetimi',
        p: 'Sahada mevcut toplam güce bağlı olarak birden fazla istasyondaki güç çıkışını yönetin. Şarj cihazı kullanımını optimize edin ve şarj süresini azaltın.' },
      { tip: 'ideal', resimler: [U + 'c6_solution.png'], baslik: 'C6 şunlar için ideal', ikonlar: [
        { id: 'fc556e6', ad: "Hızlı Şarj Hub'ları" }, { id: 'fd25e41', ad: 'Kamusal Altyapı' }, { id: 'bc28738', ad: 'Otobüs ve Kamyon Garajları' },
        { id: '14c613d', ad: 'Ticari Filolar' }, { id: 'a1260ed', ad: 'Süpermarketler' }] },
      { tip: 'ozellik', veri: ozellik.c6, resimSol: -90, egim: true },
      { tip: 'diger', urunler: [kart.c2, kart.c7, kart.nz] },
    ],
  },

  '/xcharge-c7eu-ultra-hizli-sarj-istasyonu/': {
    baslik: 'XCharge C7EU Ultra-hızlı Şarj İstasyonu',
    bloklar: [
      { tip: 'ust', satirlar: [{ t: 'Ultra-hızlı Şarj Cihazı', kalin: false, kucuk: true }, { t: 'C7EU', kalin: true }],
        aciklama: "C7 Ultra-hızlı Şarj İstasyonu, bağımsız, kompakt bir tasarımda 400kW'a kadar çıkışla elektrikli araç şarj deneyimini yeniden tanımlıyor.",
        etiket: 'c7', ikonlar: [
          { id: '251ee90', deger: '400 kW', etiket: 'Maks. Çıkış Gücü' }, { id: '8a3ebf5', deger: '200～1000 Vdc', etiket: 'Çıkış Voltajı' },
          { id: 'af5753e', deger: '21.5 inch', etiket: 'Full HD Ekran' }, { id: 'bdc3844', deger: '13.3 inch', etiket: 'HMI Dokunmatik Ekran' }],
        video: U + 'c7_banner.mp4' },
      { tip: 'pdf', href: U + 'C7-Data-sheet.pdf' },
      { tip: 'giris', h4: 'Yüksek Güç Çıkışı', p: "C7, daha fazlasının kilidini açmak için maksimum 600A'de 400 kW'a kadar güç sağlayabilir daha kısa şarj süresine sahip olasılıklar.", dar: true },
      { tip: 'video', src: U + 'c7_v1.mp4', oran: '1220 / 813' },
      { tip: 'kartlar', kartlar: [
        { video: U + 'c7_v2.mp4', h3: 'HD Reklam Ekranı', p: '21,5 inç Yüksek Çözünürlüklü Ekran', ust: 88, beyaz: true },
        { video: U + 'c7_v3.mp4', h3: 'Dokunmatik ekran', p: '13,3 inç HMI Dokunmatik Ekran', ust: 88, beyaz: true },
      ], pad: [2, 10] },
      { tip: 'bant', video: U + 'c7_v4.mp4', h3: 'Dinamik Güç Dağıtımı', p: 'Her iki konektörün çıkışını otomatik olarak ayarlayarak her kullanıcının şarj deneyimini geliştirir.', ust: 107, orta: true, pRenk: '#033e8a', pad: [67, 70] },
      { tip: 'kartlar', kucuk: true, kartlar: [
        { video: U + 'c7_v5.mp4', h3: 'Bariyersiz Tasarım', p: 'Yenilikçi tasarım, tüm kullanıcılar için erişilebilirliği garanti eder.', ust: 88 },
        { video: U + 'c7_v6.mp4', h3: 'Kablo Yönetimi', p: 'Kilitleme retraktörü, araçlara kolay ve güvenli bir şekilde erişilebilmesini sağlar.', ust: 412 },
      ], pad: [20, 20] },
      { tip: 'giris', h4: 'Özelleştirilebilir Pazarlama', p: pazarlama, ust: 72 },
      { tip: 'video', src: U + 'c7_v7.mp4', oran: '1220 / 686' },
      { tip: 'ideal', resimler: [U + 'c7_solution.png', U + 'c7_solution2.png', U + 'c7_solution3.png'], baslik: 'C7 şunlar için ideal', ikonlar: [
        { id: '88656c0', ad: "Ultra-Hızlı Şarj Hub'ları" }, { id: '70778ec', ad: 'Otobüs ve Kamyon Garajları' },
        { id: 'f62625b', ad: 'Ticari Filolar' }, { id: '81386e0', ad: 'Otoyollar' }] },
      { tip: 'yan', video: 'https://solutions2charge.com/wp-content/uploads/2025/02/final2.mp4', h4: 'Maksimum Performans için Tasarlandı', p: 'Şık ve kompakt bir tasarımda yüksek çıkış gücü.' },
      { tip: 'ozellik', veri: ozellik.c7, ortali: true },
      { tip: 'diger', baslik: 'Diğer Ürünler', urunler: [kart.c2, kart.c6b, kart.nz] },
    ],
  },

  '/xcharge-batarya-entegreli-sarj-istasyonu-net-zero-series/': {
    baslik: 'XCharge Batarya Entegreli Şarj İstasyonu Net Zero Series',
    bloklar: [
      { tip: 'ust', satirlar: [{ t: 'Batarya Entegreli Şarj İstasyonu', kalin: false, kucuk: true }, { t: 'Net Zero Series', kalin: true }],
        aciklama: 'Hızlı şarjın her yerde erişilebilir olduğu bir dünya - 19 inç dokunmatik ekran, aktif termal soğutma ve aynı anda şarj edebilen iki konektör ile donatılmış, türünün ilk örneği çift yönlü bataryaya entegre DC Hızlı Şarj Cihazı.',
        etiket: 'nz', ikonlar: [
          { id: 'a23ea31', deger: '233 kWh or 466 kWh', etiket: 'Batarya Deposu' }, { id: '42256d2', deger: '210 kW', etiket: 'Maksimum Çıkış Gücü' },
          { id: 'c19c1fa', deger: '300～1000 Vdc', etiket: 'Output Voltage' }],
        video: U + 'nzs_banner.mp4' },
      { tip: 'pdf', href: '#' },
      { tip: 'giris', h4: 'Batarya Entegreli', p: "233 kWh lityum-iyon batarya paketleri, gelişmiş performans ve dayanıklılık için aktif olarak soğutulur.\nBataryayı 466 kWh'ye kadar iki katına çıkarma seçeneği. Daha az güç girişi ile daha yüksek güç çıkışı." },
      { tip: 'video', src: U + 'nzs_v1.mp4', oran: '1220 / 813' },
      { tip: 'kartlar', kartlar: [
        { video: U + 'nzs_v2.mp4', h3: 'Çift Yönlülük', p: 'Bataryadan Şebekeye (B2G) işlevi, bataryanın yoğun talep sırasında şebekeyi dengelemek ve genel sistem güvenilirliğini artırmak için şebekeye geri elektrik vermesini sağlar.', ust: 80 },
        { video: U + 'nzs_v3.mp4', h3: 'Akıllı Enerji Yönetimi', p: 'Yoğunluk azaltma avantajından yararlanarak işletme gelirinizi en üst düzeye çıkarın: Elektrik fiyatları en düşükken aküyü şarj edin ve fiyatlar yükseldiğinde bu enerjiyi boşaltın.', ust: 80 },
      ], pad: [34, 10] },
      { tip: 'giris', h4: 'Kolay ve basit kurulum', ust: 72, alt: 43 },
      { tip: 'bant', video: U + 'nzs_v4.mp4', h3: 'Kolay Kurulum ve Kompakt Tasarım', p: 'Küçük bir alan kaplayan ve hepsi bir arada tasarıma sahip çözüm.', ust: 206, sol: 60, beyaz: true, pad: [10, 50] },
      { tip: 'kurulum', sol: { zemin: U + 'zerbg-small.jpg', video: U + 'nzs_v5.mp4', h3: 'Kolay Kurulum', p: 'Endüstriyel bir priz aracılığıyla tek noktadan bağlantı, hızlı şarj için ağır yapı gereksinimini ortadan kaldırır.' },
        sag: { zemin: U + 'nzs_v6.png', h3: 'Mikro Şebeke Uyumlu', p: 'Fotovoltaik enerji ve batarya depolamayı entegre ederek, şebeke kesintileri sırasında çalışabilir ve dalgalanan enerji taleplerini dengeleyebilir.' } },
      { tip: 'giris', h4: 'Tamamen Özelleştirilebilir', p: 'Vinil Kaplama. Özel kullanıcı arayüzü. OCPP 1.6 & 2.0 uyumlu.', ust: 72 },
      { tip: 'video', src: U + 'nzs_v7.mp4', oran: '1220 / 686' },
      { tip: 'sekmeler', baslik: 'Akıllı Enerji Yönetimi', sekmeler: [
        { ad: 'Maks. Modu', video: U + 'nzs_v8.mp4', metin: 'Maksimum miktarda enerji sağlar ve güç deposunu sürekli olarak şarj eder.' },
        { ad: 'Eco Modu', video: U + 'nzs_v9.mp4', metin: 'Eko Modunda, depolama ünitesi yalnızca yoğun olmayan saatlerde şarj olur.' },
        { ad: 'Kullanıcı Tanımlı Mod', video: U + 'nzs_v10.mp4', metin: 'Operatörün yerel şebekesindeki farklı koşullara göre bataryayı şarj etme ve boşaltma tercihlerini seçmesine olanak tanır.' },
        { ad: 'Güç Rezerv Modu', video: U + 'nzs_v11.mp4', metin: 'Güç Rezerv Modu, şarj cihazında her zaman belirli bir miktarda enerji tutulmasını sağlar. Elektrik kesintisi durumunda, şarj cihazı acil bir durumda araçlara güç vermeye devam edebilir.' },
        { ad: 'Pil-Şebeke Modu', video: U + 'nzs_v12.mp4', metin: 'Yoğun saatlerde, batarya nispeten dolu olduğunda şebekeye geri enerji satabilir.' },
      ] },
      { tip: 'ideal', resimler: [U + 'nzs_solution.png'], baslik: 'Net Zero Serisi şunlar için ideal', ikonlar: [
        { id: '1d4fdfe', ad: 'Sınırlı Güce Sahip Mülkler' }, { id: '45d17d7', ad: 'Yakıt İstasyonları' }, { id: 'd2eb70f', ad: 'Uzak Lokasyonlar' },
        { id: 'e76f361', ad: 'Ticari Merkezler' }, { id: 'f1b27e5', ad: 'Otobüs ve Kamyon Garajları' }], altBosluk: 70 },
      { tip: 'yan', video: 'https://solutions2charge.com/wp-content/uploads/2025/02/xcharge_3840.mp4', h4: 'Yarının enerji taleplerini karşılamak için tamamen yeni bir yol', p: 'Devrim yaratan şarj deneyimi' },
      { tip: 'ozellik', veri: ozellik.nz, resimSol: -40, egim: true },
      { tip: 'diger', urunler: [kart.c2, kart.c6, kart.c7] },
    ],
  },
}
