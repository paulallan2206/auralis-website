'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import SectionLabel from '@/components/ui/SectionLabel'
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, CheckCircle } from 'lucide-react'

const services = [
  'Développement Web',
  'Application Web / Mobile',
  'E-commerce',
  'Intelligence Artificielle',
  'Automatisation',
  'Transformation Digitale',
  'Branding & Identité',
  'Marketing Digital',
  'Autre',
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', budget: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return
    setStatus('loading')
    // Simulated submit — integrate with Supabase or Resend
    await new Promise((r) => setTimeout(r, 1500))
    setStatus('success')
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-64 bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <SectionLabel>Parlons de votre projet</SectionLabel>
            <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-6 mt-2">
              Démarrons<br />
              <span className="text-gradient">ensemble.</span>
            </h1>
            <p className="max-w-xl mx-auto text-lg text-navy-300 font-body">
              Partagez votre vision. Nous vous répondons sous 24h avec une analyse initiale et une proposition.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">

              {/* Left: contact info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-display font-bold text-xl text-white mb-6">Restons en contact</h2>
                  <div className="space-y-5">
                    {[
                      { icon: Mail, label: 'Email', value: 'contact@auralistechnology.com', href: 'mailto:contact@auralistechnology.com' },
                      { icon: Phone, label: 'Téléphone / WhatsApp', value: '+241 00 00 00 00', href: 'https://wa.me/24100000000' },
                      { icon: MapPin, label: 'Localisation', value: 'Libreville, Gabon', href: null },
                    ].map(({ icon: Icon, label, value, href }) => (
                      <div key={label} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div>
                          <p className="text-xs text-navy-500 uppercase tracking-widest font-body mb-0.5">{label}</p>
                          {href ? (
                            <a href={href} className="text-navy-200 hover:text-white transition-colors font-body text-sm">{value}</a>
                          ) : (
                            <p className="text-navy-200 font-body text-sm">{value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Response time */}
                <div className="p-5 rounded-xl bg-indigo-600/10 border border-indigo-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm font-semibold text-white font-display">Délai de réponse</span>
                  </div>
                  <p className="text-sm text-navy-300 font-body">Nous nous engageons à vous répondre sous <strong className="text-white">24h ouvrées</strong> avec une analyse initiale de votre projet.</p>
                </div>

                {/* WhatsApp direct */}
                <a
                  href="https://wa.me/24100000000?text=Bonjour%20AURALIS%2C%20je%20souhaite%20discuter%20d'un%20projet."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/15 transition-all duration-200"
                >
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                  <div>
                    <p className="text-sm font-semibold text-white font-display">Discuter sur WhatsApp</p>
                    <p className="text-xs text-navy-400 font-body">Réponse rapide — disponible 9h–20h</p>
                  </div>
                </a>
              </div>

              {/* Right: form */}
              <div className="lg:col-span-2">
                {status === 'success' ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-12 rounded-2xl bg-glass border border-indigo-500/20">
                    <div className="w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center mb-6">
                      <CheckCircle className="w-8 h-8 text-indigo-400" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-white mb-3">Message envoyé !</h3>
                    <p className="text-navy-300 font-body max-w-md">
                      Merci pour votre confiance. Nous analyserons votre projet et vous contacterons sous 24h avec une proposition initiale.
                    </p>
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl bg-glass border border-white/10">
                    <h2 className="font-display font-bold text-xl text-white mb-6">Votre projet</h2>
                    <div className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs text-navy-400 font-body mb-2 uppercase tracking-widest">Nom complet *</label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Paul Dupont"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-navy-600 text-sm font-body focus:border-indigo-500/50 focus:outline-none focus:bg-white/[0.07] transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-navy-400 font-body mb-2 uppercase tracking-widest">Entreprise</label>
                          <input
                            type="text"
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="Mon Entreprise SA"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-navy-600 text-sm font-body focus:border-indigo-500/50 focus:outline-none focus:bg-white/[0.07] transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs text-navy-400 font-body mb-2 uppercase tracking-widest">Email *</label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="vous@entreprise.com"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-navy-600 text-sm font-body focus:border-indigo-500/50 focus:outline-none focus:bg-white/[0.07] transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-navy-400 font-body mb-2 uppercase tracking-widest">Téléphone / WhatsApp</label>
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+241 00 00 00 00"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-navy-600 text-sm font-body focus:border-indigo-500/50 focus:outline-none focus:bg-white/[0.07] transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs text-navy-400 font-body mb-2 uppercase tracking-widest">Service souhaité</label>
                          <select
                            name="service"
                            value={form.service}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body focus:border-indigo-500/50 focus:outline-none transition-all appearance-none"
                          >
                            <option value="" className="bg-navy-900">Choisir un service</option>
                            {services.map((s) => (
                              <option key={s} value={s} className="bg-navy-900">{s}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-navy-400 font-body mb-2 uppercase tracking-widest">Budget estimé</label>
                          <select
                            name="budget"
                            value={form.budget}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body focus:border-indigo-500/50 focus:outline-none transition-all appearance-none"
                          >
                            <option value="" className="bg-navy-900">Sélectionner</option>
                            <option className="bg-navy-900">Moins de 200 000 FCFA</option>
                            <option className="bg-navy-900">200 000 – 500 000 FCFA</option>
                            <option className="bg-navy-900">500 000 – 1 000 000 FCFA</option>
                            <option className="bg-navy-900">Plus de 1 000 000 FCFA</option>
                            <option className="bg-navy-900">À définir ensemble</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-navy-400 font-body mb-2 uppercase tracking-widest">Décrivez votre projet *</label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={5}
                          placeholder="Parlez-nous de votre projet, vos objectifs, votre délai idéal..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-navy-600 text-sm font-body focus:border-indigo-500/50 focus:outline-none focus:bg-white/[0.07] transition-all resize-none"
                        />
                      </div>

                      <button
                        onClick={handleSubmit}
                        disabled={status === 'loading'}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-glow-indigo transition-all duration-300 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed font-body"
                      >
                        {status === 'loading' ? (
                          <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Envoi en cours...</>
                        ) : (
                          <><Send className="w-5 h-5" /> Envoyer ma demande</>
                        )}
                      </button>

                      <p className="text-center text-xs text-navy-500 font-body">
                        Vos données sont confidentielles. Premier échange sans engagement.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
