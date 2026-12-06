import { useMemo } from 'react';
import { VENOM_PROJECTS, type ProjectData, type VenomVideo } from '../data/venomProjects';

interface CarouselEntry {
  project: ProjectData;
  video: VenomVideo;
}

interface ProjectPreviewSectionProps {
  onSelectVideo: (project: ProjectData, video: VenomVideo) => void;
}

export function ProjectPreviewSection({ onSelectVideo }: ProjectPreviewSectionProps) {
  const { widescreenEntries, portraitEntries } = useMemo(() => {
    const wide: CarouselEntry[] = [];
    const tall: CarouselEntry[] = [];

    for (const project of VENOM_PROJECTS) {
      for (const video of project.videos) {
        if (video.aspect === 'portrait') {
          tall.push({ project, video });
        } else {
          wide.push({ project, video });
        }
      }
    }

    return {
      widescreenEntries: [...wide, ...wide],
      portraitEntries: [...tall, ...tall],
    };
  }, []);

  return (
    <section
      aria-label="Project Video Preview Carousel"
      className="relative bg-[#0C0C0C] py-20 sm:py-24 md:py-28 overflow-hidden"
    >
      <div className="px-5 sm:px-8 md:px-10 mb-10 sm:mb-14 text-center">
        <span className="block text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D7E2EA]/55 font-light mb-3">
          Live Reel Preview
        </span>
        <h2
          className="hero-heading font-black uppercase tracking-tight leading-none"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
        >
          Selected Cuts
        </h2>
      </div>

      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#0C0C0C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#0C0C0C] to-transparent" />

      <div className="flex flex-col gap-4 sm:gap-5">
        {/* Row 1: Widescreen & Square Cinema — Infinite Scroll Left */}
        <div className="overflow-hidden">
          <div className="flex w-max gap-3 sm:gap-4 animate-carousel-left">
            {widescreenEntries.map(({ project, video }, idx) => (
              <button
                key={`wide-${video.id}-${idx}`}
                type="button"
                onClick={() => onSelectVideo(project, video)}
                className={`group relative shrink-0 overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-[#141414] cursor-pointer text-left h-[190px] sm:h-[230px] md:h-[250px] ${
                  video.aspect === 'square' ? 'aspect-square' : 'aspect-video'
                }`}
              >
                <img
                  src={video.preview}
                  alt={video.title}
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-75 group-hover:opacity-95 transition-opacity" />

                <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5">
                  <span className="block text-[10px] uppercase tracking-widest text-[#D7E2EA]/65 font-light">
                    {project.name}
                  </span>
                  <p className="text-xs sm:text-sm font-medium uppercase tracking-wide text-[#D7E2EA] truncate">
                    {video.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Vertical 9:16 Reels — Infinite Scroll Right */}
        <div className="overflow-hidden">
          <div className="flex w-max gap-3 sm:gap-4 animate-carousel-right">
            {portraitEntries.map(({ project, video }, idx) => (
              <button
                key={`tall-${video.id}-${idx}`}
                type="button"
                onClick={() => onSelectVideo(project, video)}
                className="group relative shrink-0 overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-[#141414] cursor-pointer text-left w-[155px] sm:w-[190px] md:w-[210px] aspect-[9/16]"
              >
                <img
                  src={video.preview}
                  alt={video.title}
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-75 group-hover:opacity-95 transition-opacity" />

                <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5">
                  <span className="block text-[10px] uppercase tracking-widest text-[#D7E2EA]/65 font-light">
                    {project.name}
                  </span>
                  <p className="text-xs sm:text-sm font-medium uppercase tracking-wide text-[#D7E2EA] truncate">
                    {video.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
