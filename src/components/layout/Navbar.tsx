'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronRight } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Réalisations', href: '/realisations' },
  { label: 'À Propos', href: '/a-propos' },
  { label: 'Blog', href: '/blog' },
  { label: 'Tarification', href: '/tarification' },
]

function cn(...classes: string[]) { return classes.filter(Boolean).join(' ') }

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-[#0F172A]/90 backdrop-blur-xl border-b border-white/5 shadow-lg' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#0686D4] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-bold text-sm" style={{fontFamily:'Space Grotesk'}}>A</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-white text-lg tracking-tight" style={{fontFamily:'Space Grotesk'}}>AURALIS</span>
              <span className="text-xs text-[#64748B] tracking-[0.15em] uppercase">Technology</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className="px-4 py-2 text-sm text-[#94A3B8] hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <Link href="/contact"
              className="group flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#4F46E5] to-[#0686D4] text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all duration-200 hover:scale-105">
              Démarrer un projet
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-[#94A3B8] hover:text-white">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#1E293B]/95 backdrop-blur-xl border-t border-white/5">
          <div className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                className="px-4 py-3 text-[#94A3B8] hover:text-white hover:bg-white/5 rounded-lg transition-all">
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#4F46E5] to-[#0686D4] text-white text-sm font-medium rounded-xl">
              Démarrer un projet <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
