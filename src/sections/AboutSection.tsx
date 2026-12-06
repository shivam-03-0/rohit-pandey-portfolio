import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';

const ABOUT_PARAGRAPH =
  "I'm Rohit Pandey, an AI Filmmaker & Video Editor driven by cinematic visual storytelling. I combine generative AI tools like Google Flow and Higgsfield Seedance with precision Adobe editing workflows to craft unforgettable brand films, reels, and UGC stories.";

const DECORATIVE_IMAGES = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

const HIGHLIGHTS = [
  {
    label: 'Production Craft',
    title: 'Filmmaking & Reels',
    points: [
      'Short-form reels & cinematic cuts',
      'Brand films & product commercials',
      'UGC video editing & pacing',
      'Visual storytelling & sound design',
    ],
  },
  {
    label: 'Tools & Technologies',
    title: 'AI & Post-Production',
    points: [
      'Google Flow & Higgsfield Seedance',
      'Adobe video-editing workflows',
      'Generative AI video production',
      'Digital content production pipelines',
    ],
  },
  {
    label: 'Creative Focus',
    title: 'Direction & Vision',
    points: [
      'AI-powered visual development',
      'Creative direction & moodframing',
      'Scroll-stopping hooks & visual pacing',
      'Story-driven commercial aesthetics',
    ],
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24 sm:py-28 bg-[#0C0C0C]"
    >
      {/* Top-left: Moon icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none select-none">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.moon}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-left: 3D object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.object}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top-right: Lego icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.lego}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-right: 3D group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.group}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center gap-12 sm:gap-16 md:gap-20 w-full max-w-5xl">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_PARAGRAPH}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[660px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        {/* Experience, Tools & Background Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full">
          {HIGHLIGHTS.map((item, idx) => (
            <FadeIn key={item.title} delay={0.1 + idx * 0.1} y={24}>
              <div className="h-full rounded-[28px] border border-[#D7E2EA]/20 bg-[#111111]/95 p-6 sm:p-7 flex flex-col gap-3">
                <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-light">
                  {item.label}
                </span>
                <h3 className="text-lg sm:text-xl font-medium uppercase tracking-wide text-[#D7E2EA]">
                  {item.title}
                </h3>
                <ul className="flex flex-col gap-2 text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#D7E2EA]/60 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <ContactButton />
      </div>
    </section>
  );
}
