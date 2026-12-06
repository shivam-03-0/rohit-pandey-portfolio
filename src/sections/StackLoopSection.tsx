import {
  Clapperboard,
  Cpu,
  Film,
  Layers,
  Scissors,
  Sparkles,
  Video,
  Wand2,
} from 'lucide-react';

const STACK_ITEMS = [
  { label: 'Google Flow', icon: Sparkles },
  { label: 'Higgsfield Seedance', icon: Wand2 },
  { label: 'Adobe Video Workflows', icon: Film },
  { label: 'Generative AI', icon: Cpu },
  { label: 'AI Filmmaking', icon: Clapperboard },
  { label: 'Cinematic Editing', icon: Scissors },
  { label: 'UGC & Reels', icon: Video },
  { label: 'Creative Direction', icon: Layers },
];

const LOOP_ITEMS = [...STACK_ITEMS, ...STACK_ITEMS];

export function StackLoopSection() {
  return (
    <section
      aria-label="Tools and Tech Stack"
      className="relative bg-[#0C0C0C] border-y border-[#D7E2EA]/15 py-6 sm:py-8 overflow-hidden group"
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#0C0C0C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#0C0C0C] to-transparent" />

      <div className="flex w-max animate-stack-loop">
        {LOOP_ITEMS.map(({ label, icon: Icon }, index) => (
          <div
            key={`${label}-${index}`}
            className="flex items-center gap-3 px-6 sm:px-8 shrink-0"
          >
            <div className="flex items-center gap-2.5 rounded-full border border-[#D7E2EA]/20 bg-white/[0.03] px-5 py-2.5 text-[#D7E2EA]/90 hover:border-[#D7E2EA]/50 hover:bg-white/[0.06] transition-colors">
              <Icon className="w-4 h-4 text-[#BBCCD7] shrink-0" />
              <span className="text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest whitespace-nowrap">
                {label}
              </span>
            </div>
            <span className="text-[#D7E2EA]/25 text-xs select-none" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
