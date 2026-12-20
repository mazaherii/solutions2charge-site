// Bulunamayan sayfa.
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './Kurumsal.css'

export default function Bulunamadi() {
  return (
    <section className="bulunamadi">
      <div className="kap">
        <span className="ust-etiket">404</span>
        <h1>Aradığınız sayfa bulunamadı.</h1>
        <p>Sayfa taşınmış ya da kaldırılmış olabilir.</p>
        <Link to="/" className="dugme koyu">Anasayfaya dönün <ArrowRight /></Link>
      </div>
    </section>
  )
}
