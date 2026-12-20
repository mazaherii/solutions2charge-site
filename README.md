# Solutions to Charge sitesi (React)

solutions2charge.com/tr WordPress sitesinin Vite + React ile yeniden yapımı.

- `npm run dev` geliştirme, `npm run build` yayın derlemesi (`dist/`).
- `npm run build:s2c` önizleme derlemesi (`TABAN=/s2c/`, `dist-s2c/`), faynart.com/s2c altına konur.
- Görseller `public/upl/` altında, WordPress yükleme yollarıyla aynı.
- İçerik: `src/data/` (site bilgileri, çözüm metinleri, ürün sayfaları ve teknik tablolar).
- Üç büyük video (SOLUTIONS_TO_CHARGE_TR_v4.mp4, final2.mp4, xcharge_3840.mp4) şimdilik canlı siteden oynatılıyor; kalıcı yayından önce sıkıştırılıp `public/upl/` altına konmalı.
- Formlar `api/form.php` ve `api/kariyer.php` uç noktalarına gönderir; sunucu tarafı henüz yok.
