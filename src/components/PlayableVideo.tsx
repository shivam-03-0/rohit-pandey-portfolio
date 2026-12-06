import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { VenomVideo } from '../data/venomProjects';

interface PlayableVideoProps {
  video: VenomVideo;
  isPlaying: boolean;
  onTogglePlay: (videoId: string) => void;
  onExpand: (video: VenomVideo) => void;
  className?: string;
  style?: CSSProperties;
}

export function PlayableVideo({
  video,
  isPlaying,
  onTogglePlay,
  onExpand,
  className = '',
  style,
}: PlayableVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !isPlaying) return;

    el.muted = isMuted;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        el.muted = true;
        setIsMuted(true);
        el.play().catch(() => {});
      });
    }
  }, [isPlaying, isMuted]);

  const handleMuteToggle = (e: MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleExpandClick = (e: MouseEvent) => {
    e.stopPropagation();
    onExpand(video);
  };

  return (
    <div
      onClick={() => onTogglePlay(video.id)}
      role="button"
      tabIndex={0}
      aria-label={`${isPlaying ? 'Pause' : 'Play'} ${video.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTogglePlay(video.id);
        }
      }}
      style={style}
      className={`group relative overflow-hidden bg-[#141414] cursor-pointer select-none ${className}`.trim()}
    >
      {isPlaying ? (
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          autoPlay
          playsInline
          loop
          muted={isMuted}
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          src={video.poster}
          alt={video.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}

      {/* Subtle dark gradient for legibility */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 bg-gradient-to-t from-black/75 via-black/15 to-transparent ${
          isPlaying ? 'opacity-40 group-hover:opacity-90' : 'opacity-80 group-hover:opacity-95'
        }`}
      />

      {/* Center Play / Pause button */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300 ${
          isPlaying ? 'opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100' : 'opacity-100'
        }`}
      >
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#D7E2EA]/70 bg-black/60 flex items-center justify-center text-[#D7E2EA] transition-transform duration-200 group-hover:scale-110">
          {isPlaying ? (
            <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
          ) : (
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
          )}
        </div>
      </div>

      {/* Top-right quick controls */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-2 z-10">
        {isPlaying && (
          <button
            type="button"
            onClick={handleMuteToggle}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-black/85 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        )}
        <button
          type="button"
          onClick={handleExpandClick}
          aria-label={`Open ${video.title} in theater player`}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-black/85 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom caption */}
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/70 font-light">
            {video.tag}
          </span>
          <p className="text-xs sm:text-sm md:text-base font-medium uppercase tracking-wide text-[#D7E2EA] truncate">
            {video.title}
          </p>
        </div>
      </div>
    </div>
  );
}
