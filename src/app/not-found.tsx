import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-64 bg-indigo-600/10 rounded-full blur-[120px]" />

      <div className="relative z-10 text-center max-w-lg">
        <div className="font-display font-bold text-[120px] leading-none text-gradient mb-4 opacity-30">
          404
        </div>
        <h1 className="font-display font-bold text-3xl text-white mb-4">
          Page introuvable
        </h1>
        <p className="text-navy-400 font-body mb-10 text-lg leading-relaxed">
          Cette page n'existe pas ou a été déplacée. Revenez à l'accueil pour continuer votre navigation.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-medium rounded-xl hover:shadow-glow-indigo transition-all duration-200 hover:scale-105 font-body"
          >
            <Home className="w-4 h-4" />
            Accueil
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all font-body"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </div>
  )
}
