import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Play, X } from 'lucide-react';
import type { ProjectData, VenomVideo } from '../data/venomProjects';

interface ProjectModalProps {
  project: ProjectData | null;
  initialVideo?: VenomVideo | null;
  onClose: () => void;
}

export function ProjectModal({ project, initialVideo, onClose }: ProjectModalProps) {
  const [activeVideo, setActiveVideo] = useState<VenomVideo | null>(null);

  useEffect(() => {
    if (!project) {
      setActiveVideo(null);
      return;
    }
    setActiveVideo(initialVideo ?? project.videos[0] ?? null);
  }, [project, initialVideo]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && activeVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[32px] sm:rounded-[40px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project video player"
              className="absolute right-4 top-4 sm:right-6 sm:top-6 rounded-full p-2 text-[#D7E2EA]/70 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-4 mb-5 pr-10">
              <span className="text-4xl sm:text-5xl font-black leading-none">{project.number}</span>
              <div>
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  <Film className="w-3.5 h-3.5" />
                  <span>
                    {project.category} · {project.videos.length}{' '}
                    {project.videos.length === 1 ? 'Video' : 'Videos'}
                  </span>
                </div>
                <h3 className="text-xl sm:text-3xl font-medium uppercase">{project.name}</h3>
              </div>
            </div>

            {/* Main Playable Video Stage */}
            <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-black border border-[#D7E2EA]/15 mb-4">
              <video
                key={activeVideo.src}
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[58vh] object-contain mx-auto bg-black"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">
                  Now Playing · {activeVideo.tag}
                </span>
                <p className="text-base sm:text-lg font-medium uppercase tracking-wide">
                  {activeVideo.title}
                </p>
              </div>
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/60 max-w-md">
                {project.subtitle}
              </p>
            </div>

            {/* Playlist selector when project has multiple videos */}
            {project.videos.length > 1 && (
              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[#D7E2EA]/15">
                {project.videos.map((vid, idx) => {
                  const isCurrent = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer border ${
                        isCurrent
                          ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA] font-medium'
                          : 'bg-white/[0.03] text-[#D7E2EA]/80 border-[#D7E2EA]/25 hover:bg-[#D7E2EA]/10'
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>
                        0{idx + 1} · {vid.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
