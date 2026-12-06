import { FadeIn } from '../components/FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'AI Filmmaking & Generative Video',
    description:
      'End-to-end generative video production and AI-powered visual storytelling using Google Flow, Higgsfield Seedance, and emerging AI creative workflows.',
  },
  {
    number: '02',
    name: 'Video Editing & Cinematic Storytelling',
    description:
      'Precision-paced narrative edits, color grading, sound design, and motion polish built on professional Adobe video-editing workflows.',
  },
  {
    number: '03',
    name: 'Reels, UGC & Product Videos',
    description:
      'High-converting short-form reels, creator-style UGC campaigns, and commercial product spots tailored to capture attention and elevate brand presence.',
  },
  {
    number: '04',
    name: 'Creative Direction & Visual Development',
    description:
      'Cohesive visual identity, concept framing, and art direction that turn raw ideas into striking, unforgettable visual experiences.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="capabilities"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(2.5rem, 10.5vw, 145px)' }}
        >
          Capabilities
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className={`flex flex-row items-start sm:items-center gap-6 sm:gap-12 md:gap-16 py-8 sm:py-10 md:py-12 ${
                i < SERVICES.length - 1 ? 'border-b' : ''
              }`}
              style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
            >
              <span
                className="font-black leading-none text-[#0C0C0C] shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
