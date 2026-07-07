import Link from 'next/link'
import { ArrowRight, Mail, MessageCircle } from 'lucide-react'
import SectionWrapper from '@/components/ui/SectionWrapper'

export default function CTASection() {
  return (
    <SectionWrapper>
      <div className="relative overflow-hidden rounded-3xl">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-700" />
        <div className="absolute inset-0 bg-gradient-glow opacity-40" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        {/* Glow orb */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-400/20 rounded-full blur-[80px]" />

        <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-semibold tracking-widest uppercase mb-6 font-body">
            Démarrons ensemble
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
            Votre transformation<br />digitale commence ici.
          </h2>
          <p className="max-w-xl mx-auto text-white/70 text-lg mb-10 font-body leading-relaxed">
            Partagez votre vision. Nous vous proposons une stratégie claire sous 24h.
            Premier échange gratuit et sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 font-semibold rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-200 text-base font-body"
            >
              <Mail className="w-5 h-5" />
              Nous écrire
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/24100000000?text=Bonjour%2C%20je%20souhaite%20d%C3%A9marrer%20un%20projet%20avec%20AURALIS."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 border border-white/20 text-white font-medium rounded-2xl hover:bg-white/20 transition-all duration-200 text-base font-body"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
          <p className="mt-8 text-white/40 text-sm font-body">
            Réponse garantie sous 24h • Devis gratuit • Aucun engagement
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
