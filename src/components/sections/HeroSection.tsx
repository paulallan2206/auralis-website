'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-glow opacity-60" />

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(79,70,229,0.8) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(79,70,229,0.8) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/15 rounded-full blur-[100px] animate-glow-pulse delay-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">

        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600/10 border border-indigo-500/20 mb-8 animate-fade-up">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-indigo-300 font-body">
            Votre partenaire en transformation digitale
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-6 animate-fade-up delay-100">
          Innover.{' '}
          <span className="text-gradient">Connecter.</span>
          <br />
          Transformer.
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-navy-300 leading-relaxed mb-12 animate-fade-up delay-200 font-body">
          AURALIS Technology accompagne les entreprises dans leur transformation numérique
          grâce à des solutions web, IA, automatisation et conseil stratégique.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-fade-up delay-300">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold rounded-2xl hover:shadow-glow-indigo transition-all duration-300 hover:scale-105 text-base font-body"
          >
            Démarrer un projet
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-2xl hover:bg-white/10 transition-all duration-200 text-base font-body"
          >
            Découvrir nos solutions
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 max-w-lg mx-auto gap-8 animate-fade-up delay-400">
          {[
            { value: '100%', label: 'Satisfaction client' },
            { value: '24h', label: 'Délai de réponse' },
            { value: '4', label: "Pôles d'expertise" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-2xl text-gradient mb-1">{stat.value}</div>
              <div className="text-xs text-navy-400 font-body">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up delay-500">
        <span className="text-xs text-navy-500 tracking-widest uppercase font-body">Explorer</span>
        <ChevronDown className="w-5 h-5 text-navy-500 animate-bounce" />
      </div>
    </section>
  )
}
