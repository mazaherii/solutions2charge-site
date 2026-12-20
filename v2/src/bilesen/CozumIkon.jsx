// Altı çözümün çizgi simgeleri (S2C için çizildi; renk currentColor).
const yollar = {
  donanim: (
    <>
      <rect x="4" y="3" width="10" height="18" rx="2" />
      <path d="M7 6.5h4" />
      <path d="M9.8 9.5 8.3 12.5h2.4L9.2 15.5" />
      <path d="M14 9.5h1.5a2 2 0 0 1 2 2v4.25a1.25 1.25 0 0 0 2.5 0V8.5L18.5 7" />
      <path d="M2.5 21h13" />
    </>
  ),
  'proje-yonetimi': (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4.5V3h6v1.5" />
      <path d="m8.5 10.3 1.2 1.2 2.3-2.4" />
      <path d="M14 10.3h2" />
      <path d="m8.5 15.6 1.2 1.2 2.3-2.4" />
      <path d="M14 15.6h2" />
    </>
  ),
  kurulum: (
    <>
      <path d="M5 16.5a7 7 0 0 1 14 0" />
      <path d="M10 10V6.5h4V10" />
      <path d="M3 16.5h18v1.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-1.5Z" />
    </>
  ),
  'yonetim-platformu': (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
      <path d="m6.5 12.5 3-3 2.5 2 4.5-4.5" />
    </>
  ),
  'mobil-uygulama': (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
      <path d="m12.8 7-2.1 3.6h2.8l-2.1 3.6" />
    </>
  ),
  'bakim-ve-onarim': (
    <>
      <path d="M14.6 6.4a4 4 0 0 0-5.3 5.2l-5.6 5.6a1.8 1.8 0 0 0 2.6 2.5l5.6-5.6a4 4 0 0 0 5.2-5.3l-2.3 2.3-2.2-.4-.4-2.2 2.4-2.1Z" />
      <path d="m16.5 16.5 1.5 1.5 3-3" />
    </>
  ),
}

export default function CozumIkon({ ad, className = '' }) {
  return (
    <svg className={`cozum-ikon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {yollar[ad]}
    </svg>
  )
}
