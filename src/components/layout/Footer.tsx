import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'

const services = [
  { label: 'Développement Web', href: '/services#web' },
  { label: 'IA & Automatisation', href: '/services#ia' },
  { label: 'Transformation Digitale', href: '/services#consulting' },
  { label: 'Branding & Marketing', href: '/services#branding' },
]
const company = [
  { label: 'À Propos', href: '/a-propos' },
  { label: 'Réalisations', href: '/realisations' },
  { label: 'Blog', href: '/blog' },
  { label: 'Tarification', href: '/tarification' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-white/5">
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="font-bold text-3xl text-white mb-2" style={{fontFamily:'Space Grotesk'}}>Prêt à transformer votre entreprise ?</h2>
              <p className="text-[#64748B] text-lg">Parlons de votre projet. Réponse sous 24h garantie.</p>
            </div>
            <Link href="/contact"
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#4F46E5] to-[#0686D4] text-white font-medium rounded-xl hover:opacity-90 transition-all hover:scale-105 whitespace-nowrap">
              Démarrer un projet <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#0686D4] flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{fontFamily:'Space Grotesk'}}>A</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-white text-lg tracking-tight" style={{fontFamily:'Space Grotesk'}}>AURALIS</span>
                <span className="text-xs text-[#64748B] tracking-[0.15em] uppercase">Technology</span>
              </div>
            </Link>
            <p className="text-[#64748B] text-sm leading-relaxed mb-4">Votre partenaire en transformation digitale. Innovation, créativité, confiance.</p>
            <p className="text-[#475569] text-xs italic">"Shaping Tomorrow, Today."</p>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm mb-5 tracking-wide" style={{fontFamily:'Space Grotesk'}}>Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm text-[#64748B] hover:text-white transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm mb-5 tracking-wide" style={{fontFamily:'Space Grotesk'}}>Entreprise</h3>
            <ul className="space-y-3">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-sm text-[#64748B] hover:text-white transition-colors">{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm mb-5 tracking-wide" style={{fontFamily:'Space Grotesk'}}>Contact</h3>
            <ul className="space-y-4">
              <li><a href="mailto:contact@auralistechnology.com" className="flex items-start gap-3 text-sm text-[#64748B] hover:text-white transition-colors"><Mail className="w-4 h-4 mt-0.5 text-[#4F46E5] shrink-0" />contact@auralistechnology.com</a></li>
              <li><a href="https://wa.me/24100000000" className="flex items-start gap-3 text-sm text-[#64748B] hover:text-white transition-colors"><Phone className="w-4 h-4 mt-0.5 text-[#4F46E5] shrink-0" />+241 00 00 00 00</a></li>
              <li><span className="flex items-start gap-3 text-sm text-[#64748B]"><MapPin className="w-4 h-4 mt-0.5 text-[#4F46E5] shrink-0" />Libreville, Gabon</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#475569]">© {new Date().getFullYear()} AURALIS Technology. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link href="/mentions-legales" className="text-xs text-[#475569] hover:text-[#94A3B8] transition-colors">Mentions légales</Link>
            <Link href="/confidentialite" className="text-xs text-[#475569] hover:text-[#94A3B8] transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
