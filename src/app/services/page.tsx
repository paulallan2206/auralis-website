import { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'
import CTASection from '@/components/sections/CTASection'
import Link from 'next/link'
import {
  Globe, Brain, LineChart, Palette,
  Check, ArrowRight, Code2, ShoppingCart,
  Smartphone, Bot, Workflow, BarChart3,
  Search, Megaphone, Brush, FileSearch,
  Map, RefreshCw, Zap
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Développement web, IA, transformation digitale et branding. Découvrez les solutions AURALIS Technology.',
}

const poles = [
  {
    id: 'web',
    icon: Globe,
    color: 'indigo',
    gradient: 'from-indigo-600/20 to-transparent',
    border: 'border-indigo-500/20',
    iconBg: 'bg-indigo-600/10 text-indigo-400',
    badge: 'bg-indigo-600/10 text-indigo-400 border-indigo-500/20',
    title: 'Développement Web & Applications',
    tagline: "Votre présence digitale, sans compromis.",
    description: "Nous concevons et développons des solutions web de haute qualité — des sites vitrine élégants aux applications complexes — avec les mêmes standards techniques que les meilleures entreprises mondiales.",
    services: [
      { icon: Globe, name: 'Sites corporate', desc: 'Sites vitrine professionnels multi-pages, SEO-ready et optimisés pour la conversion.' },
      { icon: Zap, name: 'Landing pages', desc: 'Pages de conversion haute performance pour vos campagnes marketing et lancements.' },
      { icon: ShoppingCart, name: 'E-commerce', desc: 'Boutiques en ligne complètes avec gestion des stocks, paiement et livraison.' },
      { icon: Code2, name: 'Applications web', desc: "Applications métier sur mesure, SaaS et plateformes digitales scalables." },
      { icon: Smartphone, name: 'Applications mobiles', desc: 'Applications mobiles cross-platform performantes et intuitives.' },
    ],
    stack: ['Next.js 14', 'TypeScript', 'TailwindCSS', 'Supabase', 'Vercel', 'Framer Motion'],
  },
  {
    id: 'ia',
    icon: Brain,
    color: 'cyan',
    gradient: 'from-cyan-600/20 to-transparent',
    border: 'border-cyan-500/20',
    iconBg: 'bg-cyan-600/10 text-cyan-400',
    badge: 'bg-cyan-600/10 text-cyan-400 border-cyan-500/20',
    title: 'Intelligence Artificielle & Automatisation',
    tagline: "Libérez le potentiel de vos équipes.",
    description: "L'IA n'est plus une option. Nous intégrons des solutions d'intelligence artificielle concrètes et des automatisations intelligentes qui transforment vos processus et multiplient votre productivité.",
    services: [
      { icon: Bot, name: 'Assistants IA sur mesure', desc: 'Assistants conversationnels entraînés sur vos données et processus métier.' },
      { icon: Brain, name: 'Chatbots intelligents', desc: 'Chatbots IA pour votre service client, support et qualification des leads.' },
      { icon: Workflow, name: 'Automatisation de workflows', desc: 'Automatisation de vos processus répétitifs pour gagner en efficacité.' },
      { icon: RefreshCw, name: 'Optimisation de processus', desc: 'Analyse et restructuration de vos flux pour éliminer les inefficacités.' },
      { icon: Code2, name: 'Intégration IA', desc: "Intégration d'IA dans vos outils et systèmes existants." },
    ],
    stack: ['OpenAI GPT-4', 'Claude API', 'LangChain', 'n8n', 'Make', 'Zapier'],
  },
  {
    id: 'consulting',
    icon: LineChart,
    color: 'violet',
    gradient: 'from-violet-600/20 to-transparent',
    border: 'border-violet-500/20',
    iconBg: 'bg-violet-600/10 text-violet-400',
    badge: 'bg-violet-600/10 text-violet-400 border-violet-500/20',
    title: 'Transformation Digitale',
    tagline: "Du diagnostic à l'exécution.",
    description: "La transformation digitale n'est pas qu'un projet IT. C'est un changement organisationnel profond. Nous vous guidons de l'audit initial à l'implémentation complète, en accompagnant vos équipes à chaque étape.",
    services: [
      { icon: FileSearch, name: 'Audit digital complet', desc: 'Évaluation complète de votre maturité digitale et identification des axes prioritaires.' },
      { icon: Map, name: 'Stratégie numérique', desc: "Définition d'une roadmap digitale alignée avec vos objectifs business." },
      { icon: BarChart3, name: 'Optimisation des processus', desc: 'Refonte de vos processus métier pour maximiser efficacité et scalabilité.' },
      { icon: RefreshCw, name: 'Accompagnement au changement', desc: 'Formation, conduite du changement et suivi de l\'adoption digitale.' },
    ],
    stack: ['Audit 360°', 'Roadmap', 'KPIs', 'Formation', 'Suivi'],
  },
  {
    id: 'branding',
    icon: Palette,
    color: 'indigo',
    gradient: 'from-indigo-600/10 via-cyan-600/10 to-transparent',
    border: 'border-white/10',
    iconBg: 'bg-indigo-600/10 text-indigo-400',
    badge: 'bg-indigo-600/10 text-indigo-400 border-indigo-500/20',
    title: 'Branding & Marketing Digital',
    tagline: "Une marque qui se souvient.",
    description: "Votre identité de marque est votre premier actif commercial. Nous créons des marques mémorables et des stratégies marketing digitales qui génèrent de la croissance réelle, pas juste de la visibilité.",
    services: [
      { icon: Brush, name: 'Identité visuelle', desc: 'Logo, charte graphique, guidelines — une identité cohérente et distinctive.' },
      { icon: Palette, name: 'Création de contenu', desc: 'Contenus visuels et éditoriaux qui renforcent votre positionnement.' },
      { icon: Search, name: 'SEO & référencement', desc: 'Stratégie SEO pour apparaître là où vos clients vous cherchent.' },
      { icon: Megaphone, name: 'Campagnes publicitaires', desc: 'Google Ads, Meta Ads — campagnes optimisées pour le ROI.' },
      { icon: Globe, name: 'Réseaux sociaux', desc: "Stratégie et gestion de vos présences sociales pour bâtir une communauté engagée." },
    ],
    stack: ['Figma', 'Adobe CC', 'Google Ads', 'Meta Ads', 'SEMrush', 'Canva Pro'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-indigo-600/15 rounded-full blur-[100px]" />
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-cyan-600/10 rounded-full blur-[100px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <SectionLabel>Ce que nous faisons</SectionLabel>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6 mt-2">
              Nos <span className="text-gradient">Solutions</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-navy-300 font-body leading-relaxed">
              Quatre pôles d'expertise complémentaires pour accompagner votre transformation digitale de A à Z.
            </p>
          </div>
        </section>

        {/* Nav rapide */}
        <div className="sticky top-16 z-40 bg-navy/80 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
              {poles.map((pole) => (
                <a
                  key={pole.id}
                  href={`#${pole.id}`}
                  className="flex-shrink-0 px-4 py-2 rounded-lg text-sm text-navy-400 hover:text-white hover:bg-white/5 transition-all font-body"
                >
                  {pole.title.split(' ')[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Pôles */}
        {poles.map((pole, idx) => {
          const PoleIcon = pole.icon
          return (
            <SectionWrapper key={pole.id} id={pole.id} dark={idx % 2 === 1}>
              <div className={`absolute inset-0 bg-gradient-to-br ${pole.gradient} opacity-30 pointer-events-none`} />
              <div className="relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                  {/* Left: info */}
                  <div>
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold mb-6 font-body ${pole.badge}`}>
                      <PoleIcon className="w-3.5 h-3.5" />
                      Pôle {idx + 1}
                    </div>
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
                      {pole.title}
                    </h2>
                    <p className="text-lg font-medium text-navy-300 mb-4 font-body italic">
                      "{pole.tagline}"
                    </p>
                    <p className="text-navy-400 leading-relaxed mb-8 font-body">
                      {pole.description}
                    </p>

                    {/* Stack */}
                    <div>
                      <p className="text-xs font-semibold text-navy-500 uppercase tracking-widest mb-3 font-body">Technologies & outils</p>
                      <div className="flex flex-wrap gap-2">
                        {pole.stack.map((tech) => (
                          <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-navy-300 font-body">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className={`mt-8 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-medium rounded-xl text-sm hover:shadow-glow-indigo transition-all duration-200 hover:scale-105 font-body`}
                    >
                      Démarrer un projet
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Right: services list */}
                  <div className="space-y-4">
                    {pole.services.map((service) => {
                      const ServiceIcon = service.icon
                      return (
                        <div
                          key={service.name}
                          className={`flex items-start gap-4 p-5 rounded-xl bg-glass border ${pole.border} hover:bg-white/[0.04] transition-all duration-200`}
                        >
                          <div className={`w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center ${pole.iconBg}`}>
                            <ServiceIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-display font-semibold text-white text-sm mb-1">{service.name}</h4>
                            <p className="text-navy-400 text-sm leading-relaxed font-body">{service.desc}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </SectionWrapper>
          )
        })}

        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
