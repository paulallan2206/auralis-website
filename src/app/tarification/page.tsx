import { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'
import CTASection from '@/components/sections/CTASection'
import Link from 'next/link'
import { Check, ArrowRight, HelpCircle, Zap, Rocket, Building2, Globe, Brain, LineChart, Palette } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tarification',
  description: 'Tarifs transparents et accessibles pour votre transformation digitale. Développement web, IA, consulting et branding.',
}

const webPacks = [
  {
    name: 'Starter',
    price: '120 000',
    desc: 'Idéal pour étudiants, freelances et petites activités.',
    delay: '5–7 jours',
    features: ['Landing page professionnelle', 'Design responsive mobile', 'Formulaire de contact', 'Intégration WhatsApp', 'Mise en ligne incluse', 'Optimisation SEO de base'],
    highlighted: false,
  },
  {
    name: 'Business',
    price: '350 000',
    desc: 'Pour les PME et entrepreneurs en croissance.',
    delay: '10–14 jours',
    features: ['Site multi-pages (5–8 pages)', 'Système de blog intégré', 'Formulaires avancés', 'Analytics & suivi', 'SEO avancé', 'Support 3 mois inclus', 'Optimisation performance'],
    highlighted: true,
    badge: 'Recommandé',
  },
  {
    name: 'Premium',
    price: '750 000',
    desc: 'Pour les entreprises établies qui exigent l\'excellence.',
    delay: '21–30 jours',
    features: ['Site premium jusqu\'à 15 pages', 'CMS personnalisé', 'Multilingue (FR/EN)', 'Intégrations API', 'Analytics avancé', 'Support 6 mois', 'Formation équipe', 'Optimisation Core Web Vitals'],
    highlighted: false,
  },
  {
    name: 'E-commerce',
    price: '500 000',
    desc: 'Boutique en ligne complète et prête à vendre.',
    delay: '14–21 jours',
    features: ['Jusqu\'à 100 produits', 'Paiement en ligne', 'Gestion des stocks', 'Tableau de bord vendeur', 'SEO e-commerce', 'Support 3 mois'],
    highlighted: false,
  },
]

const iaPacks = [
  {
    name: 'Assistant IA Essentiel',
    price: '150 000',
    desc: 'Chatbot IA basique pour votre site ou application.',
    features: ['Chatbot IA personnalisé', 'Base de connaissances (50 pages)', 'Intégration site web', 'Tableau de bord conversations', 'Support 1 mois'],
  },
  {
    name: 'Assistant IA Business',
    price: '400 000',
    desc: 'Solution IA avancée adaptée à vos processus métier.',
    features: ['IA entraînée sur vos données', 'Intégration multi-canal (Web, WhatsApp)', 'Automatisation workflows', 'Analytics IA avancé', 'Support 3 mois', 'Formation équipe'],
    highlighted: true,
    badge: 'Populaire',
  },
  {
    name: 'Automatisation Pro',
    price: '250 000',
    desc: 'Automatisation de vos processus répétitifs.',
    features: ['Audit des processus', 'Jusqu\'à 5 workflows automatisés', 'Intégrations outils existants', 'Documentation complète', 'Support 2 mois'],
  },
]

const bundlePacks = [
  {
    icon: Rocket,
    name: 'Startup Launch',
    price: '450 000',
    desc: 'Tout ce qu\'une startup naissante a besoin pour décoller.',
    features: ['Identité visuelle complète', 'Site Business', 'Réseaux sociaux (setup)', 'Chatbot IA basique', 'SEO de lancement'],
  },
  {
    icon: Globe,
    name: 'PME Digitale',
    price: '800 000',
    desc: 'La transformation complète pour les PME ambitieuses.',
    features: ['Audit digital', 'Site Premium', 'CRM intégré', 'Automatisation (3 workflows)', 'SEO avancé', 'Support 6 mois'],
    highlighted: true,
    badge: 'Best value',
  },
  {
    icon: Building2,
    name: 'Entreprise Intelligente',
    price: 'Sur devis',
    desc: 'Transformation totale avec IA au cœur de votre organisation.',
    features: ['Audit complet', 'Application sur mesure', 'IA Business', 'Dashboard analytics', 'Formation équipes', 'Accompagnement 6 mois'],
  },
]

const brandingPacks = [
  { name: 'Logo Essentiel', price: '75 000', delay: '3–5 jours', features: ['3 concepts logo', '2 révisions', 'Fichiers HD (PNG, SVG)'] },
  { name: 'Identité Visuelle', price: '200 000', delay: '7–10 jours', features: ['Logo complet', 'Charte graphique', 'Templates réseaux sociaux', '3 révisions'] },
  { name: 'Pack Marketing Mensuel', price: '150 000/mois', delay: 'Récurrent', features: ['20 visuels/mois', 'Gestion 2 réseaux', 'Reporting mensuel'] },
]

const maintenance = [
  { name: 'Maintenance Essentielle', price: '50 000/mois', features: ['Mises à jour techniques', 'Sauvegardes hebdomadaires', 'Support email (48h)'] },
  { name: 'Maintenance Premium', price: '100 000/mois', features: ['Tout Essentiel +', 'Modifications mineures (2h/mois)', 'Support prioritaire (24h)', 'Rapport mensuel', 'Monitoring 24/7'] },
]

const faqs = [
  { q: 'Le paiement peut-il être échelonné ?', a: 'Oui. Nous proposons un paiement en 2 ou 3 fois sans frais pour tous les projets de plus de 200 000 FCFA. 50% à la signature, le solde à la livraison.' },
  { q: 'Y a-t-il des frais cachés ?', a: 'Aucun. Le prix affiché est le prix final. Les éventuels frais d\'hébergement ou de nom de domaine sont clairement mentionnés dans le devis.' },
  { q: 'Comment se déroule un projet ?', a: 'Découverte → Devis → Contrat → Conception → Développement → Tests → Livraison → Accompagnement. Vous êtes impliqué à chaque étape clé.' },
  { q: 'Proposez-vous un programme pour jeunes entrepreneurs ?', a: 'Oui. Notre programme AURALIS Launch offre des tarifs préférentiels aux étudiants, jeunes entrepreneurs et associations. Contactez-nous pour en savoir plus.' },
  { q: 'Quels sont les délais de réponse ?', a: 'Nous nous engageons à répondre sous 24h ouvrées à toute demande, et sous 4h pour les urgences des clients en maintenance.' },
]

function PackCard({ pack, currency = 'FCFA' }: { pack: any, currency?: string }) {
  return (
    <div className={`relative p-7 rounded-2xl border transition-all duration-300 flex flex-col ${
      pack.highlighted
        ? 'bg-gradient-to-b from-indigo-600/20 to-indigo-600/5 border-indigo-500/50 shadow-glow-indigo'
        : 'bg-glass border-white/10 hover:border-white/20'
    }`}>
      {pack.badge && (
        <div className="absolute -top-3 left-6">
          <span className="px-4 py-1 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-semibold rounded-full font-body">
            {pack.badge}
          </span>
        </div>
      )}
      {pack.icon && <pack.icon className="w-6 h-6 text-indigo-400 mb-3" />}
      <h3 className="font-display font-bold text-lg text-white mb-1">{pack.name}</h3>
      {pack.desc && <p className="text-navy-400 text-sm mb-4 font-body">{pack.desc}</p>}
      <div className="mb-4">
        <span className="font-display font-bold text-2xl text-white">{pack.price}</span>
        {!pack.price.includes('devis') && !pack.price.includes('/') && (
          <span className="text-navy-400 text-sm ml-1 font-body"> {currency}</span>
        )}
        {pack.delay && <div className="text-xs text-navy-500 mt-0.5 font-body">Délai : {pack.delay}</div>}
      </div>
      <ul className="space-y-2.5 mb-6 flex-1">
        {pack.features.map((f: string) => (
          <li key={f} className="flex items-start gap-2 text-sm text-navy-300 font-body">
            <Check className={`w-4 h-4 mt-0.5 shrink-0 ${pack.highlighted ? 'text-indigo-400' : 'text-navy-500'}`} />
            {f}
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200 font-body ${
          pack.highlighted
            ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:shadow-glow-indigo'
            : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
        }`}
      >
        Demander un devis <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}

export default function TarificationPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-indigo-600/10 rounded-full blur-[100px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <SectionLabel>Tarification</SectionLabel>
            <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-6 mt-2">
              Des offres pour<br />
              <span className="text-gradient">chaque ambition</span>
            </h1>
            <p className="max-w-xl mx-auto text-lg text-navy-300 font-body mb-8">
              Transparence totale. Aucun frais caché. Paiement échelonné disponible.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-navy-400 font-body">
              {['Paiement en 2–3 fois', 'Devis gratuit sous 24h', 'Sans engagement initial', 'Programme jeunes entrepreneurs'].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-indigo-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Web & Apps */}
        <SectionWrapper id="web">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <Globe className="w-6 h-6 text-indigo-400" />
              <h2 className="font-display font-bold text-2xl text-white">Développement Web & Applications</h2>
            </div>
            <p className="text-navy-400 font-body">Du site vitrine à l'application complexe — des solutions qui durent.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {webPacks.map((p) => <PackCard key={p.name} pack={p} />)}
          </div>
        </SectionWrapper>

        {/* IA */}
        <SectionWrapper id="ia" dark>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <Brain className="w-6 h-6 text-cyan-400" />
              <h2 className="font-display font-bold text-2xl text-white">Intelligence Artificielle & Automatisation</h2>
            </div>
            <p className="text-navy-400 font-body">Solutions IA sur mesure pour transformer vos processus.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {iaPacks.map((p) => <PackCard key={p.name} pack={p} />)}
          </div>
        </SectionWrapper>

        {/* Bundles */}
        <SectionWrapper id="bundles">
          <div className="text-center mb-12">
            <SectionLabel>Packs complets</SectionLabel>
            <h2 className="font-display font-bold text-3xl text-white mb-3">Transformation clé en main</h2>
            <p className="text-navy-400 font-body max-w-lg mx-auto">Combinez plusieurs services et économisez jusqu'à 30% par rapport aux prix unitaires.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {bundlePacks.map((p) => <PackCard key={p.name} pack={p} />)}
          </div>
        </SectionWrapper>

        {/* Branding */}
        <SectionWrapper dark>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Palette className="w-6 h-6 text-violet-400" />
                <h2 className="font-display font-bold text-2xl text-white">Branding & Marketing</h2>
              </div>
              <p className="text-navy-400 font-body mb-8">Identité visuelle et présence digitale qui rayonnent.</p>
              <div className="space-y-4">
                {brandingPacks.map((p) => <PackCard key={p.name} pack={p} />)}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <LineChart className="w-6 h-6 text-indigo-400" />
                <h2 className="font-display font-bold text-2xl text-white">Maintenance & Support</h2>
              </div>
              <p className="text-navy-400 font-body mb-8">Parce que le digital ne dort jamais, votre site non plus.</p>
              <div className="space-y-4">
                {maintenance.map((p) => <PackCard key={p.name} pack={p} />)}
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* Consulting */}
        <SectionWrapper>
          <div className="max-w-3xl mx-auto text-center">
            <LineChart className="w-8 h-8 text-violet-400 mx-auto mb-4" />
            <h2 className="font-display font-bold text-3xl text-white mb-4">Transformation Digitale & Consulting</h2>
            <p className="text-navy-400 font-body mb-8 text-lg">
              L'audit digital démarre à <span className="text-white font-semibold">75 000 FCFA</span>. Les projets d'accompagnement complet sont tarifés sur mesure selon votre contexte, vos objectifs et la durée d'engagement.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold rounded-2xl hover:shadow-glow-indigo transition-all duration-300 hover:scale-105 font-body"
            >
              Demander un audit gratuit
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </SectionWrapper>

        {/* FAQ */}
        <SectionWrapper dark>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="font-display font-bold text-3xl text-white">Questions fréquentes</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="p-6 rounded-xl bg-glass border border-white/5">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-semibold text-white mb-2">{faq.q}</p>
                      <p className="text-navy-400 text-sm leading-relaxed font-body">{faq.a}</p>
                    </div>
                  </div>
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
