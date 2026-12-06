import { type CSSProperties, useMemo, useRef } from 'react';
import { type MotionValue, motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const { words, totalChars } = useMemo(() => {
    const splitWords = text.split(' ');
    let runningIndex = 0;
    const mappedWords = splitWords.map((word) => {
      const chars = word.split('').map((char) => {
        const index = runningIndex;
        runningIndex += 1;
        return { char, index };
      });
      return chars;
    });
    return { words: mappedWords, totalChars: Math.max(runningIndex, 1) };
  }, [text]);

  return (
    <p ref={containerRef} className={`relative ${className}`.trim()} style={style}>
      {words.map((wordChars, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
          {wordChars.map(({ char, index }) => {
            const start = index / totalChars;
            const end = (index + 1) / totalChars;
            return (
              <AnimatedChar
                key={index}
                char={char}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </span>
      ))}
    </p>
  );
}
