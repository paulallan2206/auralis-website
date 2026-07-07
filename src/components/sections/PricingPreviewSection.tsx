import Link from 'next/link'
import { Check, ArrowRight, Zap, Building2, Rocket } from 'lucide-react'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const packs = [
  {
    icon: Zap,
    name: 'Starter',
    subtitle: 'Idéal pour démarrer',
    price: '120 000',
    currency: 'FCFA',
    features: [
      'Landing page professionnelle',
      'Design responsive mobile',
      'Formulaire de contact',
      'Intégration WhatsApp',
      'Mise en ligne incluse',
      'Optimisation SEO de base',
    ],
    delay: '5–7 jours',
    cta: 'Démarrer',
    href: '/contact',
    highlighted: false,
    border: 'border-white/10 hover:border-indigo-500/30',
    badge: null,
  },
  {
    icon: Rocket,
    name: 'Business',
    subtitle: 'Le plus populaire',
    price: '350 000',
    currency: 'FCFA',
    features: [
      'Site multi-pages complet',
      'Système de blog intégré',
      'Formulaires avancés',
      'Analytics & suivi',
      'SEO avancé',
      'Support 3 mois inclus',
    ],
    delay: '10–14 jours',
    cta: 'Choisir Business',
    href: '/contact',
    highlighted: true,
    border: 'border-indigo-500/50',
    badge: 'Recommandé',
  },
  {
    icon: Building2,
    name: 'Premium',
    subtitle: 'Transformation complète',
    price: 'Sur devis',
    currency: '',
    features: [
      'Application web sur mesure',
      'IA & automatisation',
      'Intégrations API tierces',
      'Dashboard analytics',
      'Formation équipe',
      'Accompagnement 6 mois',
    ],
    delay: 'Sur mesure',
    cta: 'Discutons',
    href: '/contact',
    highlighted: false,
    border: 'border-white/10 hover:border-violet-500/30',
    badge: null,
  },
]

export default function PricingPreviewSection() {
  return (
    <SectionWrapper dark>
      <div className="text-center mb-16">
        <SectionLabel>Tarification</SectionLabel>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
          Des offres pour <span className="text-gradient">chaque ambition</span>
        </h2>
        <p className="max-w-xl mx-auto text-navy-400 text-lg font-body">
          Paiement échelonné disponible. Aucun frais caché.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {packs.map((pack) => {
          const Icon = pack.icon
          return (
            <div
              key={pack.name}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${pack.border} ${
                pack.highlighted
                  ? 'bg-gradient-to-b from-indigo-600/20 to-indigo-600/5 shadow-glow-indigo'
                  : 'bg-glass'
              }`}
            >
              {pack.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-semibold rounded-full font-body">
                    {pack.badge}
                  </span>
                </div>
              )}

              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${
                pack.highlighted ? 'bg-indigo-600/30 text-indigo-300' : 'bg-white/5 text-navy-400'
              }`}>
                <Icon className="w-5 h-5" />
              </div>

              <h3 className="font-display font-bold text-xl text-white mb-1">{pack.name}</h3>
              <p className="text-navy-400 text-sm mb-5 font-body">{pack.subtitle}</p>

              <div className="mb-6">
                <span className="font-display font-bold text-3xl text-white">{pack.price}</span>
                {pack.currency && (
                  <span className="text-navy-400 text-sm ml-1.5 font-body">{pack.currency}</span>
                )}
                <div className="text-xs text-navy-500 mt-1 font-body">Délai : {pack.delay}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {pack.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-navy-300 font-body">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${pack.highlighted ? 'text-indigo-400' : 'text-navy-500'}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={pack.href}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all duration-200 font-body ${
                  pack.highlighted
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:shadow-glow-indigo hover:scale-[1.02]'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {pack.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )
        })}
      </div>

      <div className="text-center mt-10">
        <Link
          href="/tarification"
          className="inline-flex items-center gap-2 text-sm text-navy-400 hover:text-white transition-colors font-body"
        >
          Voir la tarification complète
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </SectionWrapper>
  )
}
