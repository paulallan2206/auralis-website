import { Shield, Zap, Users, Globe, Code2, TrendingUp, Brain } from 'lucide-react'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const differentiators = [
  { icon: Zap, color: 'text-indigo-400', bg: 'bg-indigo-600/10', title: 'Partenaire, pas prestataire', description: "Nous ne livrons pas des fichiers. Nous construisons avec vous une vision long terme et restons à vos côtés après le lancement." },
  { icon: Code2, color: 'text-cyan-400', bg: 'bg-cyan-600/10', title: 'Stack technique premium', description: "Next.js, TypeScript, Supabase, Framer Motion — les mêmes outils que Stripe, Vercel et Linear. Pas de solutions génériques." },
  { icon: Brain, color: 'text-violet-400', bg: 'bg-violet-600/10', title: 'IA intégrée nativement', description: "L'intelligence artificielle n'est pas un add-on. Elle est au cœur de chaque solution que nous concevons." },
  { icon: Shield, color: 'text-indigo-400', bg: 'bg-indigo-600/10', title: 'Transparence totale', description: "Prix clairs, délais respectés, communication ouverte. Nous construisons la confiance à chaque interaction." },
  { icon: Users, color: 'text-cyan-400', bg: 'bg-cyan-600/10', title: 'Adapté au marché africain', description: "Compréhension des réalités locales, tarification juste, et solutions conçues pour les entreprises africaines ambitieuses." },
  { icon: TrendingUp, color: 'text-violet-400', bg: 'bg-violet-600/10', title: 'Vision scalable', description: "Chaque solution est pensée pour grandir avec vous. Ce que nous construisons aujourd'hui doit servir dans 5 ans." },
]

export default function WhyAuralisSection() {
  return (
    <SectionWrapper>
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionLabel>Pourquoi AURALIS</SectionLabel>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight mt-2">
            Pas une agence.<br />
            <span className="text-gradient">Un partenaire.</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed mb-6 font-body">
            La différence entre une agence et AURALIS, c'est l'engagement. Nous ne cherchons pas à livrer un projet — nous cherchons à transformer votre entreprise.
          </p>
          <p className="text-navy-400 text-lg leading-relaxed font-body">
            Chaque recommandation est guidée par une question : est-ce que cela crée de la valeur réelle et durable pour vous ?
          </p>
          <div className="mt-10 pt-10 border-t border-white/5">
            <blockquote className="font-display text-2xl font-medium text-white italic">
              "Shaping Tomorrow, Today."
            </blockquote>
            <p className="text-navy-500 text-sm mt-2 font-body">— La promesse AURALIS</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {differentiators.map((d) => {
            const Icon = d.icon
            return (
              <div key={d.title} className="p-5 rounded-xl bg-glass border border-white/5 hover:border-white/10 transition-all duration-200">
                <div className={`w-9 h-9 rounded-lg ${d.bg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${d.color}`} />
                </div>
                <h4 className="font-display font-semibold text-sm text-white mb-1.5">{d.title}</h4>
                <p className="text-xs text-navy-400 leading-relaxed font-body">{d.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
