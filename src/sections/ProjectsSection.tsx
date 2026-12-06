import { useRef } from 'react';
import { type MotionValue, motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { PlayableVideo } from '../components/PlayableVideo';
import { VENOM_PROJECTS, type ProjectData, type VenomVideo } from '../data/venomProjects';

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  playingVideoId: string | null;
  onTogglePlay: (videoId: string) => void;
  onSelectProject: (project: ProjectData, initialVideo?: VenomVideo) => void;
}

function getAspectClass(aspect: VenomVideo['aspect']): string {
  if (aspect === 'portrait') return 'aspect-[9/16]';
  if (aspect === 'square') return 'aspect-square';
  return 'aspect-video';
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  playingVideoId,
  onTogglePlay,
  onSelectProject,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  const landscapeVideos = project.videos.filter((v) => v.aspect === 'landscape');
  const portraitVideos = project.videos.filter((v) => v.aspect === 'portrait');
  const squareVideos = project.videos.filter((v) => v.aspect === 'square');

  const hasSquareLandscapeBento =
    squareVideos.length >= 1 && landscapeVideos.length >= 1 && portraitVideos.length >= 2;
  const hasMixedBento = landscapeVideos.length >= 2 && portraitVideos.length >= 2;
  const hasTwoLandscapeOnePortrait =
    landscapeVideos.length === 2 && portraitVideos.length === 1 && squareVideos.length === 0;

  const inlineIds = new Set<string>();
  if (hasSquareLandscapeBento) {
    inlineIds.add(squareVideos[0].id);
    inlineIds.add(landscapeVideos[0].id);
    portraitVideos.slice(0, 2).forEach((v) => inlineIds.add(v.id));
  } else if (hasMixedBento) {
    landscapeVideos.slice(0, 2).forEach((v) => inlineIds.add(v.id));
    portraitVideos.slice(0, 2).forEach((v) => inlineIds.add(v.id));
  } else if (portraitVideos.length === 4 && project.videos.length === 4) {
    portraitVideos.forEach((v) => inlineIds.add(v.id));
  } else {
    project.videos.slice(0, 3).forEach((v) => inlineIds.add(v.id));
  }
  const extraVideos = project.videos.filter((v) => !inlineIds.has(v.id));

  const renderVideoStage = () => {
    // 0. Two stacked 16:9 on left + 1 tall 9:16 on right (e.g. Product Videos)
    if (hasTwoLandscapeOnePortrait) {
      const leftVids = landscapeVideos;
      const rightVid = portraitVideos[0];

      return (
        <div className="rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-3 sm:p-4">
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            <div className="md:col-span-7 flex flex-col justify-between gap-3 sm:gap-4">
              {leftVids.map((vid) => (
                <PlayableVideo
                  key={vid.id}
                  video={vid}
                  isPlaying={playingVideoId === vid.id}
                  onTogglePlay={onTogglePlay}
                  onExpand={(v) => onSelectProject(project, v)}
                  className="w-full aspect-video rounded-[20px] sm:rounded-[28px]"
                />
              ))}
            </div>

            <div className="md:col-span-5 md:relative flex justify-center">
              <PlayableVideo
                video={rightVid}
                isPlaying={playingVideoId === rightVid.id}
                onTogglePlay={onTogglePlay}
                onExpand={(v) => onSelectProject(project, v)}
                className="w-full max-w-[280px] md:max-w-none aspect-[9/16] md:aspect-auto md:absolute md:inset-0 md:h-full rounded-[20px] sm:rounded-[28px]"
              />
            </div>
          </div>
        </div>
      );
    }
    // 1. Square + Landscape left (md:col-span-4) + 2 Portraits right (md:col-span-8)
    if (hasSquareLandscapeBento) {
      const sqVid = squareVideos[0];
      const landVid = landscapeVideos[0];
      const rightVids = portraitVideos.slice(0, 2);

      return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-3 sm:p-4">
          <div className="md:col-span-4 flex flex-col justify-between gap-3 sm:gap-4">
            <PlayableVideo
              video={sqVid}
              isPlaying={playingVideoId === sqVid.id}
              onTogglePlay={onTogglePlay}
              onExpand={(v) => onSelectProject(project, v)}
              className="w-full aspect-square rounded-[20px] sm:rounded-[28px]"
            />
            <PlayableVideo
              video={landVid}
              isPlaying={playingVideoId === landVid.id}
              onTogglePlay={onTogglePlay}
              onExpand={(v) => onSelectProject(project, v)}
              className="w-full aspect-video rounded-[20px] sm:rounded-[28px]"
            />
          </div>

          <div className="md:col-span-8 md:relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:absolute md:inset-0">
              {rightVids.map((vid) => (
                <PlayableVideo
                  key={vid.id}
                  video={vid}
                  isPlaying={playingVideoId === vid.id}
                  onTogglePlay={onTogglePlay}
                  onExpand={(v) => onSelectProject(project, v)}
                  className="w-full aspect-[9/16] md:aspect-auto md:h-full rounded-[20px] sm:rounded-[28px]"
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 2. Mixed Bento (2 stacked 16:9 on left + 2 side-by-side 9:16 on right)
    if (hasMixedBento) {
      const leftVids = landscapeVideos.slice(0, 2);
      const rightVids = portraitVideos.slice(0, 2);

      return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-3 sm:p-4">
          <div className="md:col-span-5 flex flex-col justify-between gap-3 sm:gap-4">
            {leftVids.map((vid) => (
              <PlayableVideo
                key={vid.id}
                video={vid}
                isPlaying={playingVideoId === vid.id}
                onTogglePlay={onTogglePlay}
                onExpand={(v) => onSelectProject(project, v)}
                className="w-full aspect-video rounded-[20px] sm:rounded-[28px]"
              />
            ))}
          </div>

          <div className="md:col-span-7 md:relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:absolute md:inset-0">
              {rightVids.map((vid) => (
                <PlayableVideo
                  key={vid.id}
                  video={vid}
                  isPlaying={playingVideoId === vid.id}
                  onTogglePlay={onTogglePlay}
                  onExpand={(v) => onSelectProject(project, v)}
                  className="w-full aspect-[9/16] md:aspect-auto md:h-full rounded-[20px] sm:rounded-[28px]"
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 3. Single Landscape Showcase (e.g. Government of India)
    if (project.videos.length === 1 && landscapeVideos.length === 1) {
      const vid = landscapeVideos[0];
      return (
        <div className="flex justify-center rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-3 sm:p-4">
          <PlayableVideo
            video={vid}
            isPlaying={playingVideoId === vid.id}
            onTogglePlay={onTogglePlay}
            onExpand={(v) => onSelectProject(project, v)}
            className="w-full max-w-3xl aspect-video rounded-[22px] sm:rounded-[30px]"
          />
        </div>
      );
    }

    // 4. Single Portrait Showcase (e.g. Long Horn Farm)
    if (project.videos.length === 1 && portraitVideos.length === 1) {
      const vid = portraitVideos[0];
      return (
        <div className="flex justify-center rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-4 sm:p-6">
          <PlayableVideo
            video={vid}
            isPlaying={playingVideoId === vid.id}
            onTogglePlay={onTogglePlay}
            onExpand={(v) => onSelectProject(project, v)}
            className="aspect-[9/16] h-[340px] sm:h-[400px] md:h-[440px] w-auto rounded-[24px] sm:rounded-[32px]"
          />
        </div>
      );
    }

    // 5. Three Portrait Reels (e.g. Fashion)
    if (project.videos.length === 3 && portraitVideos.length === 3) {
      return (
        <div className="rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-3 sm:p-4">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {portraitVideos.map((vid) => (
              <PlayableVideo
                key={vid.id}
                video={vid}
                isPlaying={playingVideoId === vid.id}
                onTogglePlay={onTogglePlay}
                onExpand={(v) => onSelectProject(project, v)}
                className="w-full max-w-[280px] sm:max-w-none mx-auto aspect-[9/16] rounded-[20px] sm:rounded-[28px]"
              />
            ))}
          </div>
        </div>
      );
    }

    // 6. Four Portrait Reels (e.g. UGC)
    if (project.videos.length === 4 && portraitVideos.length === 4) {
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-3 sm:p-4">
          {portraitVideos.map((vid) => (
            <PlayableVideo
              key={vid.id}
              video={vid}
              isPlaying={playingVideoId === vid.id}
              onTogglePlay={onTogglePlay}
              onExpand={(v) => onSelectProject(project, v)}
              className="w-full aspect-[9/16] rounded-[20px] sm:rounded-[28px]"
            />
          ))}
        </div>
      );
    }

    // 6. Two Landscape Videos (e.g. Social Edits)
    if (project.videos.length === 2 && landscapeVideos.length === 2) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-3 sm:p-4">
          {landscapeVideos.map((vid) => (
            <PlayableVideo
              key={vid.id}
              video={vid}
              isPlaying={playingVideoId === vid.id}
              onTogglePlay={onTogglePlay}
              onExpand={(v) => onSelectProject(project, v)}
              className="w-full aspect-video rounded-[20px] sm:rounded-[28px]"
            />
          ))}
        </div>
      );
    }

    // 7. Two Portrait Reels (e.g. RAB Fashion)
    if (project.videos.length === 2 && portraitVideos.length === 2) {
      return (
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-4 sm:p-6">
          {portraitVideos.map((vid) => (
            <PlayableVideo
              key={vid.id}
              video={vid}
              isPlaying={playingVideoId === vid.id}
              onTogglePlay={onTogglePlay}
              onExpand={(v) => onSelectProject(project, v)}
              className="aspect-[9/16] h-[300px] sm:h-[360px] md:h-[420px] w-auto rounded-[24px] sm:rounded-[32px]"
            />
          ))}
        </div>
      );
    }

    // 6. Fallback adaptive row preserving true native aspect ratios
    return (
      <div className="flex flex-wrap items-center justify-center gap-4 rounded-[28px] sm:rounded-[36px] bg-white/[0.02] border border-[#D7E2EA]/10 p-4 sm:p-6">
        {project.videos.slice(0, 3).map((vid) => (
          <PlayableVideo
            key={vid.id}
            video={vid}
            isPlaying={playingVideoId === vid.id}
            onTogglePlay={onTogglePlay}
            onExpand={(v) => onSelectProject(project, v)}
            className={`${getAspectClass(vid.aspect)} h-[260px] sm:h-[340px] md:h-[380px] w-auto rounded-[22px] sm:rounded-[30px]`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-[85vh] py-4 flex items-start justify-center">
      <div className="sticky top-16 md:top-20 w-full max-w-5xl mx-auto">
        <motion.article
          style={{
            scale,
            top: `${index * 14}px`,
            transformOrigin: 'top center',
          }}
          className="relative rounded-[36px] sm:rounded-[48px] md:rounded-[56px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-7"
        >
          {/* Top Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-5 px-2 sm:px-3">
            <div className="flex items-center gap-4 sm:gap-7 md:gap-10">
              <span
                className="font-black leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(2.5rem, 7.5vw, 100px)' }}
              >
                {project.number}
              </span>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                  {project.category} · {project.videos.length}{' '}
                  {project.videos.length === 1 ? 'Video' : 'Videos'}
                </span>
                <h3
                  className="font-medium uppercase text-[#D7E2EA] leading-tight"
                  style={{ fontSize: 'clamp(1.05rem, 2.2vw, 2rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>

            <LiveProjectButton onClick={() => onSelectProject(project)} />
          </div>

          {/* Orientation-Matched Video Grid */}
          {renderVideoStage()}

          {/* Quick-launch pills for any remaining videos in larger collections */}
          {extraVideos.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3 sm:mt-4 px-2">
              <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 mr-1">
                More in {project.name}:
              </span>
              {extraVideos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => onSelectProject(project, vid)}
                  className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[11px] sm:text-xs uppercase tracking-wider text-[#D7E2EA]/85 hover:bg-[#D7E2EA]/15 transition-colors cursor-pointer"
                >
                  ▶ {vid.title}
                </button>
              ))}
            </div>
          )}
        </motion.article>
      </div>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectData, initialVideo?: VenomVideo) => void;
  playingVideoId: string | null;
  onTogglePlay: (videoId: string) => void;
}

export function ProjectsSection({
  onSelectProject,
  playingVideoId,
  onTogglePlay,
}: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {VENOM_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={VENOM_PROJECTS.length}
            progress={scrollYProgress}
            playingVideoId={playingVideoId}
            onTogglePlay={onTogglePlay}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
