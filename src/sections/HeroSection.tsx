import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';
import { ContactButton } from '../components/ContactButton';

const PORTRAIT_URL = '/rohit-avatar.webp';

export function HeroSection() {
  return (
    <section
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar + Massive Hero Heading */}
      <div className="relative z-20 flex flex-col">
        <FadeIn delay={0} y={-20}>
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
          >
            <a
              href="#about"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              Projects
            </a>
            <a
              href="mailto:rp583864@gmail.com"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              Contact
            </a>
          </nav>
        </FadeIn>

        <div className="overflow-hidden w-full mt-6 sm:mt-4 md:-mt-5">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[16vw] select-none">
              Hi, i&apos;m rohit
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic 3D Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none">
        <div
          aria-hidden="true"
          className="absolute inset-0 -m-10 rounded-full blur-3xl opacity-70"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(187, 204, 215, 0.16) 0%, rgba(100, 105, 115, 0.06) 45%, transparent 72%)',
          }}
        />
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={160}
            strength={7}
            tiltStrength={10}
            hoverScale={1.03}
          >
            <img
              src={PORTRAIT_URL}
              alt="Rohit Pandey 3D Portrait"
              decoding="async"
              fetchPriority="high"
              className="w-[270px] sm:w-[350px] md:w-[430px] lg:w-[500px] max-h-[68vh] h-auto object-contain select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)]"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            ai filmmaker &amp; video editor crafting engaging visual experiences
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
