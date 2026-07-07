import Link from 'next/link'
import { Globe, Brain, LineChart, Palette, ArrowRight } from 'lucide-react'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const services = [
  {
    icon: Globe,
    color: 'indigo',
    gradient: 'from-indigo-600/20 to-indigo-600/5',
    border: 'border-indigo-500/20 hover:border-indigo-500/50',
    glow: 'hover:shadow-[0_0_40px_rgba(79,70,229,0.15)]',
    title: 'Développement Web & Applications',
    description: 'Sites corporate, e-commerce, applications web et solutions logicielles sur mesure qui propulsent votre business.',
    features: ['Sites vitrine & landing pages', 'Plateformes e-commerce', 'Applications web métier', 'Solutions SaaS'],
    href: '/services#web',
    label: 'text-indigo-400',
    iconBg: 'bg-indigo-600/10 text-indigo-400',
  },
  {
    icon: Brain,
    color: 'cyan',
    gradient: 'from-cyan-600/20 to-cyan-600/5',
    border: 'border-cyan-500/20 hover:border-cyan-500/50',
    glow: 'hover:shadow-[0_0_40px_rgba(6,134,212,0.15)]',
    title: 'Intelligence Artificielle & Automatisation',
    description: "Assistants IA, chatbots intelligents et automatisation de workflows pour libérer le potentiel de vos équipes.",
    features: ['Assistants IA sur mesure', 'Chatbots intelligents', 'Automatisation de processus', 'Intégration IA existante'],
    href: '/services#ia',
    label: 'text-cyan-400',
    iconBg: 'bg-cyan-600/10 text-cyan-400',
  },
  {
    icon: LineChart,
    color: 'violet',
    gradient: 'from-violet-600/20 to-violet-600/5',
    border: 'border-violet-500/20 hover:border-violet-500/50',
    glow: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]',
    title: 'Transformation Digitale',
    description: 'Audit digital, stratégie de transformation et accompagnement au changement pour moderniser votre organisation.',
    features: ['Audit digital complet', 'Stratégie numérique', 'Optimisation des processus', 'Accompagnement au changement'],
    href: '/services#consulting',
    label: 'text-violet-400',
    iconBg: 'bg-violet-600/10 text-violet-400',
  },
  {
    icon: Palette,
    color: 'indigo',
    gradient: 'from-indigo-600/10 to-cyan-600/10',
    border: 'border-white/10 hover:border-indigo-500/30',
    glow: 'hover:shadow-[0_0_40px_rgba(79,70,229,0.1)]',
    title: 'Branding & Marketing Digital',
    description: "Identité de marque forte, création de contenu et campagnes digitales pour rayonner sur vos marchés cibles.",
    features: ['Identité visuelle', 'Création de contenu', 'SEO & référencement', 'Campagnes publicitaires'],
    href: '/services#branding',
    label: 'text-indigo-400',
    iconBg: 'bg-indigo-600/10 text-indigo-400',
  },
]

export default function ServicesSection() {
  return (
    <SectionWrapper id="services">
      {/* Header */}
      <div className="text-center mb-16">
        <SectionLabel>Nos pôles d'expertise</SectionLabel>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
          Une expertise <span className="text-gradient">360°</span>
        </h2>
        <p className="max-w-xl mx-auto text-navy-400 text-lg font-body leading-relaxed">
          Quatre pôles complémentaires pour couvrir l'ensemble de votre transformation digitale.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <Link
              key={service.title}
              href={service.href}
              className={`group relative p-8 rounded-2xl bg-glass border ${service.border} ${service.glow} transition-all duration-300 overflow-hidden block`}
            >
              {/* Gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center mb-6`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-white mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-navy-400 text-sm leading-relaxed mb-6 font-body">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-navy-300 font-body">
                      <span className={`w-1.5 h-1.5 rounded-full bg-current ${service.label} shrink-0`} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className={`inline-flex items-center gap-1.5 text-sm font-medium ${service.label} group-hover:gap-2.5 transition-all font-body`}>
                  En savoir plus
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-navy-300 hover:text-white hover:border-indigo-500/50 rounded-xl transition-all duration-200 text-sm font-body"
        >
          Voir tous nos services
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </SectionWrapper>
  )
}
