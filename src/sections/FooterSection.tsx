import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-6 md:px-10 pt-20 sm:pt-28 pb-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-16 sm:gap-20">
        {/* Top CTA */}
        <div className="flex flex-col items-center text-center gap-8 sm:gap-10">
          <FadeIn delay={0} y={20}>
            <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D7E2EA]/60 font-light">
              AI Filmmaker · Video Editor · Creative Professional
            </span>
          </FadeIn>

          <FadeIn delay={0.1} y={30}>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none"
              style={{ fontSize: 'clamp(2.75rem, 10vw, 130px)' }}
            >
              Let&apos;s Create
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} y={20}>
            <ContactButton />
          </FadeIn>
        </div>

        {/* Middle Info Grid */}
        <FadeIn delay={0.15} y={20}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-10 border-y border-[#D7E2EA]/15">
            {/* Navigation */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-light">
                Navigation
              </span>
              <nav aria-label="Footer Navigation" className="flex flex-col gap-2 items-start">
                <a
                  href="#about"
                  className="text-sm sm:text-base uppercase tracking-wider text-[#D7E2EA] hover:opacity-70 transition-opacity"
                >
                  About
                </a>
                <a
                  href="#capabilities"
                  className="text-sm sm:text-base uppercase tracking-wider text-[#D7E2EA] hover:opacity-70 transition-opacity"
                >
                  Capabilities
                </a>
                <a
                  href="#projects"
                  className="text-sm sm:text-base uppercase tracking-wider text-[#D7E2EA] hover:opacity-70 transition-opacity"
                >
                  Projects
                </a>
                <a
                  href="mailto:rp583864@gmail.com"
                  className="text-sm sm:text-base uppercase tracking-wider text-[#D7E2EA] hover:opacity-70 transition-opacity"
                >
                  Contact
                </a>
              </nav>
            </div>

            {/* Direct Contact & Base */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-light">
                Connect
              </span>
              <a
                href="mailto:rp583864@gmail.com"
                className="flex items-center gap-2 text-sm sm:text-base text-[#D7E2EA] hover:opacity-75 transition-opacity"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#D7E2EA]/70" />
                <span>rp583864@gmail.com</span>
              </a>
              <div className="flex items-start gap-2 text-sm text-[#D7E2EA]/70 font-light">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#D7E2EA]/60" />
                <span>Available Worldwide · Remote &amp; Studio Production</span>
              </div>
            </div>

            {/* Core Tools */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-light">
                Production Stack
              </span>
              <p className="text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                Google Flow, Higgsfield Seedance, Adobe Video-Editing Workflows,
                Generative AI &amp; Cinematic Filmmaking.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Bottom Copyright + Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#D7E2EA]/55 font-light">
          <p>&copy; {new Date().getFullYear()} Rohit Pandey. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 uppercase tracking-widest text-xs text-[#D7E2EA]/80 hover:text-[#D7E2EA] transition-colors bg-transparent border-none cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
