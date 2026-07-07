import { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'
import CTASection from '@/components/sections/CTASection'
import { Target, Eye, Heart, Lightbulb, Shield, Zap, Users, Globe, TrendingUp, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À Propos',
  description: 'Découvrez AURALIS Technology — notre vision, notre mission, nos valeurs et notre équipe.',
}

const values = [
  { icon: Lightbulb, title: 'Innovation', desc: 'Toujours proposer la solution la plus avancée, adaptée à votre contexte. Pas de templates, pas de raccourcis.', color: 'text-indigo-400', bg: 'bg-indigo-600/10' },
  { icon: Zap, title: 'Créativité', desc: "Dépasser les standards pour livrer quelque chose de distinctif. Votre marque mérite d'être unique.", color: 'text-cyan-400', bg: 'bg-cyan-600/10' },
  { icon: Shield, title: 'Fiabilité', desc: "Tenir ses engagements de délai, qualité et communication — sans exception. La parole donnée est sacrée.", color: 'text-violet-400', bg: 'bg-violet-600/10' },
  { icon: Heart, title: 'Confiance', desc: "Transparence totale sur les prix, les limites et les processus. Nous construisons des partenariats, pas des transactions.", color: 'text-indigo-400', bg: 'bg-indigo-600/10' },
  { icon: Award, title: 'Excellence', desc: "Le travail livré doit toujours dépasser les attentes initiales. La médiocrité n'a pas sa place dans notre vocabulaire.", color: 'text-cyan-400', bg: 'bg-cyan-600/10' },
  { icon: TrendingUp, title: 'Impact', desc: "Le succès se mesure par la valeur créée pour vous, pas par le nombre de pixels livrés.", color: 'text-violet-400', bg: 'bg-violet-600/10' },
]

const milestones = [
  { year: '2024', title: 'Fondation', desc: "Création d'AURALIS Technology à Libreville avec une vision claire : devenir la référence tech en Afrique centrale." },
  { year: '2024', title: 'Premiers clients', desc: "Premiers projets livrés avec excellence. Chaque réalisation devient une étude de cas et une référence." },
  { year: '2025', title: 'Expansion des services', desc: "Lancement des offres IA & Automatisation. AURALIS devient un partenaire de transformation complète." },
  { year: '2026', title: 'Croissance régionale', desc: "Développement vers les marchés CEMAC. Équipe en cours de constitution.", isFuture: true },
  { year: '2027+', title: 'Leadership africain', desc: "AURALIS vise à devenir la référence technologique en Afrique centrale et francophone.", isFuture: true },
]

export default function AProposPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-[100px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <SectionLabel>Notre histoire</SectionLabel>
              <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6 mt-2 leading-tight">
                Bâtir l'avenir<br />
                <span className="text-gradient">digital africain.</span>
              </h1>
              <p className="text-xl text-navy-300 font-body leading-relaxed">
                AURALIS Technology est né d'une conviction : les entreprises africaines méritent des solutions technologiques de niveau mondial, pensées pour leur réalité et leurs ambitions.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <SectionWrapper>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl border border-indigo-500/20 bg-indigo-600/5">
              <Eye className="w-8 h-8 text-indigo-400 mb-5" />
              <h2 className="font-display font-bold text-2xl text-white mb-4">Notre Vision</h2>
              <p className="text-navy-300 leading-relaxed font-body text-lg">
                Bâtir un avenir durable où la technologie, la créativité et la confiance se rencontrent pour transformer les entreprises et les communautés.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-cyan-500/20 bg-cyan-600/5">
              <Target className="w-8 h-8 text-cyan-400 mb-5" />
              <h2 className="font-display font-bold text-2xl text-white mb-4">Notre Mission</h2>
              <p className="text-navy-300 leading-relaxed font-body text-lg">
                Accompagner les organisations dans leur transformation numérique grâce à des solutions innovantes portées par le développement logiciel, l'IA, l'automatisation et le conseil stratégique.
              </p>
            </div>
          </div>
        </SectionWrapper>

        {/* Fondateur */}
        <SectionWrapper dark>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo placeholder */}
            <div className="relative">
              <div className="w-full aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-indigo-600/30 via-navy-800 to-violet-600/20 border border-indigo-500/20 flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-auralis mx-auto mb-4 flex items-center justify-center">
                    <span className="font-display font-bold text-3xl text-white">P</span>
                  </div>
                  <p className="text-navy-400 text-sm font-body">Photo à venir</p>
                </div>
              </div>
              {/* Floating cards */}
              <div className="absolute -bottom-4 -right-4 p-4 rounded-xl bg-navy-800 border border-indigo-500/30 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                    <Globe className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white font-display">Libreville, Gabon</div>
                    <div className="text-xs text-navy-400 font-body">Fondé en 2024</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div>
              <SectionLabel>Le fondateur</SectionLabel>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-2 mt-2">
                Paul Allan Junior
              </h2>
              <p className="text-indigo-400 font-body mb-6 text-lg">Fondateur & CEO, AURALIS Technology</p>
              <p className="text-navy-300 leading-relaxed font-body mb-6">
                Entrepreneur technologique gabonais, Paul Allan Junior a fondé AURALIS Technology avec une ambition précise : créer une entreprise qui prouve que l'excellence technologique n'est pas l'apanage des grandes métropoles mondiales.
              </p>
              <p className="text-navy-400 leading-relaxed font-body mb-8">
                Passionné par l'impact que la technologie peut avoir sur le développement des entreprises africaines, il a conçu AURALIS comme un partenaire stratégique à long terme — pas comme une simple agence de prestation.
              </p>
              <blockquote className="border-l-4 border-indigo-500 pl-6">
                <p className="text-white font-display text-xl font-medium italic mb-2">
                  "Je veux qu'une PME gabonaise puisse avoir accès aux mêmes outils et à la même expertise qu'une entreprise du CAC 40. C'est la promesse d'AURALIS."
                </p>
                <cite className="text-navy-400 text-sm font-body not-italic">— Paul Allan Junior, Fondateur</cite>
              </blockquote>
            </div>
          </div>
        </SectionWrapper>

        {/* Valeurs */}
        <SectionWrapper>
          <div className="text-center mb-16">
            <SectionLabel>Ce qui nous guide</SectionLabel>
            <h2 className="font-display font-bold text-4xl text-white">Nos valeurs fondamentales</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="p-6 rounded-xl bg-glass border border-white/5 hover:border-white/10 transition-all duration-200">
                  <div className={`w-10 h-10 rounded-xl ${v.bg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-5 h-5 ${v.color}`} />
                  </div>
                  <h3 className="font-display font-semibold text-white text-lg mb-2">{v.title}</h3>
                  <p className="text-navy-400 text-sm leading-relaxed font-body">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </SectionWrapper>

        {/* Timeline */}
        <SectionWrapper dark>
          <div className="text-center mb-16">
            <SectionLabel>Notre parcours</SectionLabel>
            <h2 className="font-display font-bold text-4xl text-white">La roadmap AURALIS</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-cyan-500 to-indigo-500/20" />
              <div className="space-y-8">
                {milestones.map((m, i) => (
                  <div key={i} className="flex gap-8 items-start">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center z-10 border ${
                      m.isFuture
                        ? 'bg-navy-800 border-white/10 border-dashed'
                        : 'bg-gradient-to-br from-indigo-600 to-cyan-600 border-indigo-500/50'
                    }`}>
                      <span className={`font-display font-bold text-xs text-center leading-tight px-1 ${m.isFuture ? 'text-navy-400' : 'text-white'}`}>
                        {m.year}
                      </span>
                    </div>
                    <div className={`flex-1 pb-8 ${m.isFuture ? 'opacity-50' : ''}`}>
                      <h3 className="font-display font-semibold text-white text-lg mb-1">{m.title}</h3>
                      <p className="text-navy-400 text-sm leading-relaxed font-body">{m.desc}</p>
                      {m.isFuture && <span className="text-xs text-indigo-400/60 font-body mt-1 block">Vision future</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionWrapper>

        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
