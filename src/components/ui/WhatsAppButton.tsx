'use client'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  return (
    <a href="https://wa.me/24100000000?text=Bonjour%20AURALIS%20Technology%2C%20je%20souhaite%20d%C3%A9marrer%20un%20projet."
      target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group">
      <span className="hidden group-hover:flex items-center bg-[#1E293B] border border-white/10 text-white text-sm px-4 py-2 rounded-xl shadow-lg whitespace-nowrap">
        Discutons de votre projet
      </span>
      <div className="w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200 hover:shadow-[0_0_30px_rgba(37,211,102,0.4)]">
        <MessageCircle className="w-7 h-7 text-white fill-white" />
      </div>
    </a>
  )
}
