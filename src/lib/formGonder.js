// Formları sunucudaki api/form.php'ye gönderir; cevap { basarili, mesaj }.
export async function formGonder(tur, alanlar) {
  try {
    const yanit = await fetch(`${import.meta.env.BASE_URL}api/form.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tur, alanlar, sayfa: window.location.pathname }),
    })
    const veri = await yanit.json().catch(() => ({}))
    if (yanit.ok && veri.success) return { basarili: true, mesaj: 'Mesajınız için teşekkürler. Mesajınız gönderildi.' }
    return { basarili: false, mesaj: veri.error || 'Mesajınız gönderilirken bir hata oluştu. Lütfen +90 216 594 90 90 numarasından bize ulaşın.' }
  } catch {
    return { basarili: false, mesaj: 'Mesajınız gönderilirken bir hata oluştu. Lütfen +90 216 594 90 90 numarasından bize ulaşın.' }
  }
}
