import { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import SectionLabel from '@/components/ui/SectionLabel'
import Link from 'next/link'
import { ArrowLeft, Clock, User, Calendar, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "L'IA peut-elle vraiment transformer une PME africaine ?",
  description: "L'intelligence artificielle n'est plus réservée aux multinationales. Découvrez comment des PME africaines peuvent concrètement bénéficier des outils IA.",
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  return (
    <>
      <Navbar />
      <main>
        <article>
          {/* Header */}
          <section className="relative pt-32 pb-16 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-hero" />
            <div className="absolute top-1/3 right-1/4 w-96 h-64 bg-cyan-600/10 rounded-full blur-[120px]" />
            <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-navy-400 hover:text-white transition-colors mb-8 font-body"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour au blog
              </Link>

              <div className="mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-semibold border text-cyan-400 bg-cyan-600/10 border-cyan-500/20 font-body">
                  Intelligence Artificielle
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl md:text-5xl text-white mb-6 leading-tight">
                L'IA peut-elle vraiment transformer une PME africaine ? Oui — et voici comment.
              </h1>

              <p className="text-xl text-navy-300 font-body leading-relaxed mb-8">
                L'intelligence artificielle n'est plus réservée aux multinationales. Découvrez comment des PME gabonaises et africaines peuvent concrètement bénéficier des outils IA disponibles aujourd'hui.
              </p>

              <div className="flex flex-wrap items-center gap-5 text-sm text-navy-400 font-body pb-8 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-auralis flex items-center justify-center">
                    <span className="font-display font-bold text-white text-xs">P</span>
                  </div>
                  <span>Paul Allan Junior</span>
                </div>
                <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />15 Juin 2025</div>
                <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" />8 min de lecture</div>
              </div>
            </div>
          </section>

          {/* Content */}
          <section className="py-12">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              <div className="grid lg:grid-cols-[1fr_280px] gap-12">
                {/* Article body */}
                <div className="prose prose-invert prose-lg max-w-none">
                  <div className="space-y-6 text-navy-300 font-body leading-relaxed">

                    <p className="text-xl text-navy-200 leading-relaxed">
                      Quand on parle d'intelligence artificielle, la plupart des dirigeants de PME africaines pensent immédiatement que c'est un sujet pour Google, Microsoft ou les grandes banques. Cette idée reçue coûte cher — en opportunités manquées et en compétitivité perdue.
                    </p>

                    <h2 className="font-display font-bold text-2xl text-white mt-10 mb-4">La réalité : l'IA est déjà accessible</h2>

                    <p>
                      En 2025, les outils d'IA disponibles sur le marché permettent à une PME de 10 personnes d'automatiser ce qui nécessitait auparavant une équipe de 50. Voici 5 cas d'usage concrets, applicables dès aujourd'hui, sans nécessiter de compétences techniques internes.
                    </p>

                    <div className="my-8 p-6 rounded-2xl bg-indigo-600/10 border border-indigo-500/20">
                      <p className="font-display font-semibold text-white mb-2">💡 Point clé</p>
                      <p className="text-navy-200 font-body">
                        L'IA ne remplace pas vos équipes. Elle les amplifie. Une entreprise qui comprend ça prend une avance décisive sur ses concurrents qui attendent que ce soit "plus simple".
                      </p>
                    </div>

                    <h2 className="font-display font-bold text-2xl text-white mt-10 mb-4">1. Le service client automatisé</h2>
                    <p>
                      Un chatbot IA entraîné sur vos FAQ, vos politiques et vos produits peut répondre à 70-80% des questions de vos clients — instantanément, 24h/24. Pour une boutique en ligne ou un service professionnel, c'est une transformation majeure.
                    </p>
                    <p>
                      <strong className="text-white">Coût estimé :</strong> 150 000 à 400 000 FCFA de mise en place. <strong className="text-white">ROI :</strong> Réduction des temps de réponse de 90%, disponibilité permanente, libération de l'équipe pour des tâches à valeur ajoutée.
                    </p>

                    <h2 className="font-display font-bold text-2xl text-white mt-10 mb-4">2. La génération de contenu marketing</h2>
                    <p>
                      Rédiger des posts pour les réseaux sociaux, des newsletters, des descriptions produits — tout cela peut être assisté par l'IA et réduit à une fraction du temps habituel. Le résultat ? Une présence digitale plus cohérente et plus fréquente, sans embaucher un rédacteur à temps plein.
                    </p>

                    <h2 className="font-display font-bold text-2xl text-white mt-10 mb-4">3. L'automatisation de la prospection</h2>
                    <p>
                      Des outils comme les séquences d'emails automatisées avec personnalisation IA permettent de maintenir un contact régulier et pertinent avec vos prospects sans intervention manuelle quotidienne. Le suivi client, qui prenait 2-3h par jour, peut être réduit à 20 minutes.
                    </p>

                    <h2 className="font-display font-bold text-2xl text-white mt-10 mb-4">Conclusion : agir maintenant</h2>
                    <p>
                      La fenêtre d'opportunité est ouverte. Les entreprises qui adoptent l'IA maintenant construisent un avantage concurrentiel qui sera très difficile à rattraper dans 3 ans. Ne laissez pas vos concurrents prendre cette avance pendant que vous attendez que ce soit "plus mature".
                    </p>

                    <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-cyan-600/10 border border-indigo-500/20">
                      <h3 className="font-display font-bold text-white text-lg mb-2">Prêt à intégrer l'IA dans votre entreprise ?</h3>
                      <p className="text-navy-300 font-body mb-4 text-sm">
                        AURALIS Technology vous accompagne dans le choix et la mise en place des solutions IA adaptées à votre contexte. Premier échange gratuit.
                      </p>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-medium rounded-xl text-sm hover:shadow-glow-indigo transition-all font-body"
                      >
                        Discutons de votre projet <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <div className="sticky top-24">
                    {/* Table of contents */}
                    <div className="p-5 rounded-xl bg-glass border border-white/5 mb-5">
                      <h4 className="font-display font-semibold text-white text-sm mb-4">Dans cet article</h4>
                      <ul className="space-y-2">
                        {['La réalité : l\'IA est accessible', 'Service client automatisé', 'Génération de contenu', 'Automatisation prospection', 'Conclusion'].map((item) => (
                          <li key={item}>
                            <a href="#" className="text-xs text-navy-400 hover:text-white transition-colors font-body flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-indigo-500 shrink-0" />
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Author card */}
                    <div className="p-5 rounded-xl bg-glass border border-white/5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-auralis flex items-center justify-center">
                          <span className="font-display font-bold text-white text-sm">P</span>
                        </div>
                        <div>
                          <p className="font-display font-semibold text-white text-sm">Paul Allan Junior</p>
                          <p className="text-xs text-navy-400 font-body">Fondateur, AURALIS Technology</p>
                        </div>
                      </div>
                      <p className="text-xs text-navy-400 font-body leading-relaxed">
                        Entrepreneur technologique, passionné par l'impact de la tech sur les entreprises africaines.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
