import { Instagram, Linkedin, Twitter } from 'lucide-react'
import Container from './ui/Container'

const footerLinks = ['Contact', 'Press Accreditation', 'Sponsorship', 'Privacy Policy']

export default function Footer() {
  return (
    <footer className="bg-black relative pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <Container narrow>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4">
            <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 text-gold animate-spin-slow" fill="currentColor">
              <polygon points="12,2 22,12 12,22 2,12" opacity="0.3" />
              <polygon points="12,6 18,12 12,18 6,12" />
            </svg>
            <span className="font-display text-gold tracking-[0.3em] sm:tracking-[0.4em] text-base sm:text-lg">NEXUS</span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 text-gold animate-spin-slow" fill="currentColor">
              <polygon points="12,2 22,12 12,22 2,12" opacity="0.3" />
              <polygon points="12,6 18,12 12,18 6,12" />
            </svg>
          </div>

          <p className="font-body text-[10px] sm:text-xs tracking-[0.4em] sm:tracking-ultra text-white/40 mb-2">GALA 2025</p>
          <p className="font-display italic text-white/60 text-sm sm:text-base mb-2">A Night of Vision</p>
          <p className="font-body text-[10px] sm:text-xs tracking-widest text-white/30 mb-6 sm:mb-8">December 12, 2025</p>

          <div className="gold-divider mb-6 sm:mb-8" />

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            {footerLinks.map((link) => (
              <button
                key={link}
                className="font-body text-[10px] sm:text-xs tracking-widest text-white/40 hover:text-gold transition-colors"
              >
                {link}
              </button>
            ))}
          </div>

          <div className="gold-divider mb-6 sm:mb-8" />

          <p className="font-body text-xs sm:text-sm text-white/40 mb-2">
            info@nexusgala.az &nbsp;·&nbsp; +994 12 000 0000
          </p>
          <p className="font-body text-[10px] sm:text-xs text-white/20 mb-6 sm:mb-8 px-4">
            © 2025 Nexus Events LLC · All Rights Reserved · Baku, Azerbaijan
          </p>

          <div className="flex justify-center gap-5 sm:gap-6">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Twitter, label: 'Twitter' },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="text-white/30 hover:text-gold transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                aria-label={label}
              >
                <Icon size={18} className="sm:w-5 sm:h-5" />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
