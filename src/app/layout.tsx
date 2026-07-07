import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'AURALIS Technology — Shaping Tomorrow, Today.',
    template: '%s | AURALIS Technology',
  },
  description: 'AURALIS Technology accompagne les entreprises dans leur transformation digitale grâce à des solutions web, IA, automatisation et conseil stratégique.',
  keywords: ['transformation digitale', 'développement web', 'intelligence artificielle', 'automatisation', 'Gabon', 'Afrique', 'AURALIS'],
  authors: [{ name: 'AURALIS Technology' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'AURALIS Technology',
    title: 'AURALIS Technology — Shaping Tomorrow, Today.',
    description: 'Votre partenaire en transformation digitale. Web, IA, automatisation et conseil stratégique.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-navy-900 text-navy-50 font-body antialiased">
        {children}
      </body>
    </html>
  )
}
