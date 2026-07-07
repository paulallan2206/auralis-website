import { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionLabel from '@/components/ui/SectionLabel'
import Link from 'next/link'
import { ArrowRight, Clock, User, Tag } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog',
  description: "Insights, guides et analyses sur la transformation digitale, l'IA et la technologie par AURALIS Technology.",
}

const categories = ['Tous', 'Transformation Digitale', 'Intelligence Artificielle', 'Développement Web', 'Marketing Digital', 'Business']

const articles = [
  {
    slug: 'ia-pme-africaines',
    category: 'Intelligence Artificielle',
    title: "L'IA peut-elle vraiment transformer une PME africaine ? Oui — et voici comment.",
    excerpt: "L'intelligence artificielle n'est plus réservée aux multinationales. Découvrez comment des PME gabonaises et africaines peuvent concrètement bénéficier des outils IA disponibles aujourd'hui.",
    date: '15 Juin 2025',
    readTime: '8 min',
    author: 'Paul Allan Junior',
    featured: true,
    color: 'from-cyan-600/30 to-transparent',
    tagColor: 'text-cyan-400 bg-cyan-600/10 border-cyan-500/20',
  },
  {
    slug: 'site-web-agence-vs-auralis',
    category: 'Développement Web',
    title: "Site web : agence classique vs AURALIS Technology — quelle différence réelle ?",
    excerpt: "Vous pensez qu'un site est un site ? Voici pourquoi le partenaire que vous choisissez détermine 80% de la valeur business que vous en tirerez.",
    date: '10 Juin 2025',
    readTime: '6 min',
    author: 'Paul Allan Junior',
    featured: false,
    color: 'from-indigo-600/20 to-transparent',
    tagColor: 'text-indigo-400 bg-indigo-600/10 border-indigo-500/20',
  },
  {
    slug: 'transformation-digitale-gabon-2025',
    category: 'Transformation Digitale',
    title: "Transformation digitale au Gabon en 2025 : état des lieux et opportunités.",
    excerpt: "Où en est le Gabon sur l'échelle de la maturité digitale ? Quels secteurs sont les plus à retard ? Et quelles sont les opportunités pour les entreprises qui agissent maintenant ?",
    date: '5 Juin 2025',
    readTime: '10 min',
    author: 'Paul Allan Junior',
    featured: false,
    color: 'from-violet-600/20 to-transparent',
    tagColor: 'text-violet-400 bg-violet-600/10 border-violet-500/20',
  },
  {
    slug: 'automatisation-workflows-guide',
    category: 'Intelligence Artificielle',
    title: "Guide pratique : automatiser 5 processus répétitifs dans votre entreprise sans coder.",
    excerpt: "De la gestion des emails à la facturation automatique, découvrez comment reprendre le contrôle de votre temps grâce aux outils d'automatisation modernes.",
    date: '1 Juin 2025',
    readTime: '12 min',
    author: 'Paul Allan Junior',
    featured: false,
    color: 'from-cyan-600/20 to-transparent',
    tagColor: 'text-cyan-400 bg-cyan-600/10 border-cyan-500/20',
  },
  {
    slug: 'identite-marque-startup',
    category: 'Marketing Digital',
    title: "Pourquoi votre identité de marque vaut plus que votre produit au démarrage.",
    excerpt: "Dans un marché où tout se ressemble, la marque est le seul vrai différenciateur durable. Voici comment la construire dès le premier jour.",
    date: '28 Mai 2025',
    readTime: '7 min',
    author: 'Paul Allan Junior',
    featured: false,
    color: 'from-indigo-600/20 to-transparent',
    tagColor: 'text-indigo-400 bg-indigo-600/10 border-indigo-500/20',
  },
]

export default function BlogPage() {
  const featured = articles[0]
  const rest = articles.slice(1)

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/2 right-1/4 w-96 h-64 bg-violet-600/10 rounded-full blur-[120px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl">
              <SectionLabel>Le blog AURALIS</SectionLabel>
              <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-6 mt-2">
                Insights &<br />
                <span className="text-gradient">Perspectives.</span>
              </h1>
              <p className="text-xl text-navy-300 font-body leading-relaxed">
                Stratégie digitale, IA, développement web — nos analyses pour vous aider à prendre les meilleures décisions technologiques.
              </p>
            </div>
          </div>
        </section>

        <SectionWrapper>
          {/* Featured article */}
          <Link href={`/blog/${featured.slug}`} className="group block mb-16">
            <div className={`relative rounded-3xl overflow-hidden border border-white/10 hover:border-indigo-500/30 transition-all duration-300 bg-gradient-to-br ${featured.color}`}>
              <div className="p-8 md:p-12">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 mb-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border font-body ${featured.tagColor}`}>
                      {featured.category}
                    </span>
                    <span className="text-xs text-navy-500 font-body">Article à la une</span>
                  </div>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4 group-hover:text-gradient transition-all duration-200 leading-tight">
                    {featured.title}
                  </h2>
                  <p className="text-navy-300 text-lg font-body leading-relaxed mb-6 max-w-2xl">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-5">
                    <div className="flex items-center gap-2 text-sm text-navy-400 font-body">
                      <User className="w-4 h-4" />
                      {featured.author}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-navy-400 font-body">
                      <Clock className="w-4 h-4" />
                      {featured.readTime} de lecture
                    </div>
                    <span className="text-sm text-navy-500 font-body">{featured.date}</span>
                  </div>
                </div>
                <div className="absolute right-8 bottom-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-2 px-4 py-2 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-sm text-indigo-300 font-body">
                    Lire l'article <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-body transition-all ${
                  cat === 'Tous'
                    ? 'bg-indigo-600/20 border border-indigo-500/30 text-indigo-300'
                    : 'bg-white/5 border border-white/10 text-navy-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group block p-6 rounded-2xl bg-glass border border-white/5 hover:border-white/15 transition-all duration-300 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border font-body ${article.tagColor}`}>
                    {article.category}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-3 group-hover:text-indigo-200 transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-navy-400 text-sm leading-relaxed font-body mb-5 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-navy-500 font-body">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.readTime}</span>
                    <span>{article.date}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-navy-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-indigo-600/10 to-cyan-600/5 border border-indigo-500/20 text-center">
            <h3 className="font-display font-bold text-2xl text-white mb-2">Restez informé</h3>
            <p className="text-navy-400 font-body mb-6">Recevez nos derniers articles et insights directement dans votre boîte mail.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-navy-600 text-sm font-body focus:border-indigo-500/50 focus:outline-none"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-medium rounded-xl text-sm hover:shadow-glow-indigo transition-all font-body whitespace-nowrap">
                S'abonner
              </button>
            </div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
