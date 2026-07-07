import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const steps = [
  {
    number: '01',
    title: 'Découverte & Audit',
    description: "Nous analysons votre situation actuelle, vos objectifs et vos contraintes pour construire une vision claire de votre transformation.",
    color: 'text-indigo-400',
    border: 'border-indigo-500/30',
    bg: 'bg-indigo-600/10',
  },
  {
    number: '02',
    title: 'Stratégie & Architecture',
    description: "Nous concevons une roadmap sur mesure, sélectionnons les technologies adaptées et définissons les priorités d'exécution.",
    color: 'text-cyan-400',
    border: 'border-cyan-500/30',
    bg: 'bg-cyan-600/10',
  },
  {
    number: '03',
    title: 'Conception & Développement',
    description: 'Nos équipes conçoivent et développent avec rigueur, en vous impliquant à chaque étape clé pour garantir l\'alignement.',
    color: 'text-violet-400',
    border: 'border-violet-500/30',
    bg: 'bg-violet-600/10',
  },
  {
    number: '04',
    title: 'Lancement & Croissance',
    description: "Déploiement, tests, formation et accompagnement continu pour maximiser l'impact de votre transformation dans la durée.",
    color: 'text-indigo-400',
    border: 'border-indigo-500/30',
    bg: 'bg-indigo-600/10',
  },
]

export default function ProcessSection() {
  return (
    <SectionWrapper dark>
      {/* Decorative bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-800/20 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10">
        <div className="text-center mb-16">
          <SectionLabel>Notre méthode</SectionLabel>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Un processus <span className="text-gradient">éprouvé</span>
          </h2>
          <p className="max-w-xl mx-auto text-navy-400 text-lg font-body leading-relaxed">
            De la découverte au lancement, chaque étape est pensée pour maximiser la valeur livrée.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

          {steps.map((step, i) => (
            <div key={step.number} className="relative group">
              <div className={`p-6 rounded-2xl bg-glass border ${step.border} hover:bg-white/[0.04] transition-all duration-300`}>
                {/* Number */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${step.bg} border ${step.border} mb-5`}>
                  <span className={`font-display font-bold text-lg ${step.color}`}>{step.number}</span>
                </div>

                {/* Title */}
                <h3 className="font-display font-semibold text-lg text-white mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-navy-400 leading-relaxed font-body">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
