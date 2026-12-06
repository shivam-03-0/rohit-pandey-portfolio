import { type ReactNode, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  tiltStrength?: number;
  hoverScale?: number;
  className?: string;
}

const SPRING_CONFIG = {
  stiffness: 120,
  damping: 20,
  mass: 0.6,
};

export function Magnet({
  children,
  padding = 100,
  strength = 6,
  tiltStrength = 0,
  hoverScale = 1,
  className = '',
}: MagnetProps) {
  const magnetRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawScale = useMotionValue(1);

  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);
  const rotateX = useSpring(rawRx, SPRING_CONFIG);
  const rotateY = useSpring(rawRy, SPRING_CONFIG);
  const scale = useSpring(rawScale, SPRING_CONFIG);

  useEffect(() => {
    const reset = () => {
      rawX.set(0);
      rawY.set(0);
      rawRx.set(0);
      rawRy.set(0);
      rawScale.set(1);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!magnetRef.current) return;

      const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distX = Math.abs(dx);
      const distY = Math.abs(dy);

      const maxRangeX = width / 2 + padding;
      const maxRangeY = height / 2 + padding;

      if (distX < maxRangeX && distY < maxRangeY) {
        const edgeX = 1 - distX / maxRangeX;
        const edgeY = 1 - distY / maxRangeY;
        const falloff = Math.min(1, Math.min(edgeX, edgeY) * 2.5);

        rawX.set((dx / strength) * falloff);
        rawY.set((dy / strength) * falloff);

        if (tiltStrength) {
          const normX = Math.max(-1, Math.min(1, dx / maxRangeX));
          const normY = Math.max(-1, Math.min(1, dy / maxRangeY));
          rawRx.set(-normY * tiltStrength * falloff);
          rawRy.set(normX * tiltStrength * falloff);
        }

        rawScale.set(1 + (hoverScale - 1) * falloff);
      } else {
        reset();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', reset);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', reset);
    };
  }, [padding, strength, tiltStrength, hoverScale, rawX, rawY, rawRx, rawRy, rawScale]);

  return (
    <div ref={magnetRef} className={`relative inline-block ${className}`.trim()}>
      <motion.div
        style={{
          x,
          y,
          rotateX,
          rotateY,
          scale,
          transformPerspective: 1000,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
