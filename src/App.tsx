import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HeroSection } from './sections/HeroSection';
import { StackLoopSection } from './sections/StackLoopSection';
import { ProjectPreviewSection } from './sections/ProjectPreviewSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { FooterSection } from './sections/FooterSection';
import type { ProjectData, VenomVideo } from './data/venomProjects';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

export default function App() {
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectData;
    initialVideo?: VenomVideo;
  } | null>(null);
  const [projectModalLoaded, setProjectModalLoaded] = useState(false);

  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const handleTogglePlay = (videoId: string) => {
    setPlayingVideoId((prev) => (prev === videoId ? null : videoId));
  };

  const handleSelectProject = (project: ProjectData, initialVideo?: VenomVideo) => {
    setPlayingVideoId(null);
    setProjectModalLoaded(true);
    setSelectedProject({ project, initialVideo });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
        style={{ overflowX: 'clip' }}
      >
        <main>
          <HeroSection />
          <StackLoopSection />
          <ProjectPreviewSection onSelectVideo={handleSelectProject} />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection
            playingVideoId={playingVideoId}
            onTogglePlay={handleTogglePlay}
            onSelectProject={handleSelectProject}
          />
        </main>

        <FooterSection />

        <Suspense fallback={null}>
          {projectModalLoaded && (
            <ProjectModal
              project={selectedProject?.project ?? null}
              initialVideo={selectedProject?.initialVideo ?? null}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
