import { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'
import CTASection from '@/components/sections/CTASection'
import { Globe, Brain, Palette, ArrowUpRight, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Réalisations',
  description: "Découvrez les projets et réalisations d'AURALIS Technology. Sites web, IA et transformation digitale.",
}

const categories = ['Tous', 'Web & Apps', 'IA & Automatisation', 'Branding', 'Consulting']

const projects = [
  {
    title: 'Plateforme E-commerce Mode',
    category: 'Web & Apps',
    tags: ['Next.js', 'Supabase', 'E-commerce'],
    description: 'Boutique en ligne complète avec gestion des stocks en temps réel, paiement mobile money et tableau de bord vendeur.',
    metrics: ['+340% de ventes en ligne', 'Mise en ligne en 18 jours'],
    color: 'from-indigo-600/30 to-indigo-600/5',
    icon: Globe,
    iconColor: 'text-indigo-400',
    soon: false,
  },
  {
    title: 'Assistant IA Service Client',
    category: 'IA & Automatisation',
    tags: ['GPT-4', 'Automatisation', 'WhatsApp'],
    description: "Chatbot IA entraîné sur la base de connaissances d'une entreprise de télécommunications, disponible 24h/24 sur WhatsApp et web.",
    metrics: ['-60% requêtes support humain', 'Réponse instantanée 24/7'],
    color: 'from-cyan-600/30 to-cyan-600/5',
    icon: Brain,
    iconColor: 'text-cyan-400',
    soon: false,
  },
  {
    title: 'Identité Visuelle Startup FinTech',
    category: 'Branding',
    tags: ['Logo', 'Charte graphique', 'Brand identity'],
    description: "Création complète de l'identité de marque pour une startup fintech gabonaise en levée de fonds — logo, charte, supports marketing.",
    metrics: ['Levée de fonds réussie', 'Identité distincte et mémorable'],
    color: 'from-violet-600/30 to-violet-600/5',
    icon: Palette,
    iconColor: 'text-violet-400',
    soon: false,
  },
]

const comingSoon = [
  { title: 'Site Cabinet Médical', tags: ['Next.js', 'Prise de RDV en ligne'] },
  { title: 'Application RH PME', tags: ['Web App', 'Automatisation'] },
  { title: 'Audit Digital Groupe Retail', tags: ['Consulting', 'Stratégie'] },
]

export default function RealisationsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/3 left-1/3 w-[500px] h-64 bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <SectionLabel>Ce que nous avons construit</SectionLabel>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6 mt-2">
              Nos <span className="text-gradient">Réalisations</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-navy-300 font-body leading-relaxed">
              Chaque projet est une transformation réelle. Des résultats concrets pour des clients ambitieux.
            </p>
          </div>
        </section>

        {/* Projects */}
        <SectionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {projects.map((project) => {
              const Icon = project.icon
              return (
                <div
                  key={project.title}
                  className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 bg-glass transition-all duration-300 hover:shadow-card-hover"
                >
                  {/* Visual */}
                  <div className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <Icon className={`w-8 h-8 ${project.iconColor}`} />
                    </div>
                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 bg-navy/80 backdrop-blur-sm text-navy-300 text-xs rounded-lg border border-white/10 font-body">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <span className="text-xs text-indigo-400 font-semibold uppercase tracking-widest font-body">{project.category}</span>
                    <h3 className="font-display font-bold text-lg text-white mt-1 mb-3">{project.title}</h3>
                    <p className="text-navy-400 text-sm leading-relaxed font-body mb-4">{project.description}</p>

                    {/* Metrics */}
                    <div className="pt-4 border-t border-white/5 space-y-1.5">
                      {project.metrics.map((metric) => (
                        <div key={metric} className="flex items-center gap-2 text-sm text-navy-300 font-body">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                          {metric}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Coming soon */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-5 h-5 text-navy-400" />
              <h3 className="font-display font-semibold text-white text-lg">Projets en cours</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {comingSoon.map((p) => (
                <div key={p.title} className="p-5 rounded-xl bg-glass border border-white/5 border-dashed">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-display font-medium text-navy-300 text-sm">{p.title}</h4>
                    <span className="text-xs text-navy-500 font-body">En cours</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-white/3 text-navy-500 text-xs rounded font-body">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        {/* Trust section */}
        <SectionWrapper dark>
          <div className="max-w-3xl mx-auto text-center">
            <SectionLabel>Notre engagement</SectionLabel>
            <h2 className="font-display font-bold text-3xl text-white mb-6">
              Chaque projet commence par une promesse.
            </h2>
            <p className="text-navy-300 text-lg font-body leading-relaxed mb-8">
              Nous documentons chaque réalisation comme une étude de cas — avec les objectifs initiaux, les défis rencontrés et les résultats mesurables. Parce que la preuve par l'exemple est la seule preuve qui compte vraiment.
            </p>
            <div className="grid grid-cols-3 gap-8">
              {[
                { value: '100%', label: 'Projets livrés dans les délais' },
                { value: '24h', label: 'Délai de réponse garanti' },
                { value: '∞', label: 'Engagement long terme' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display font-bold text-3xl text-gradient mb-2">{s.value}</div>
                  <div className="text-sm text-navy-400 font-body">{s.label}</div>
                </div>
              ))}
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
