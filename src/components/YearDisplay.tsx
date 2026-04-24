import React, { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';

interface YearDisplayProps {
  startYear: number;
  endYear: number;
}

const YearDisplay: React.FC<YearDisplayProps> = ({
  startYear,
  endYear,
}) => {
  const startYearRef = useRef<HTMLSpanElement>(null);
  const endYearRef = useRef<HTMLSpanElement>(null);
  const [displayStart, setDisplayStart] = useState(startYear);
  const [displayEnd, setDisplayEnd] = useState(endYear);
  const animFrameRef = useRef<number | null>(null);

  const animateNumber = useCallback((
    from: number,
    to: number,
    setter: (val: number) => void,
    duration: number = 800
  ) => {
    const startTime = performance.now();

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);
      setter(current);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    animateNumber(displayStart, startYear, setDisplayStart);
    animateNumber(displayEnd, endYear, setDisplayEnd);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [startYear, endYear]);

  useEffect(() => {
    if (startYearRef.current) {
      gsap.fromTo(
        startYearRef.current,
        { scale: 0.95, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
    if (endYearRef.current) {
      gsap.fromTo(
        endYearRef.current,
        { scale: 0.95, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [startYear, endYear]);

  return (
    <div className="year-display">
      <span ref={startYearRef} className="year-display__year year-display__year--start">
        {displayStart}
      </span>
      <span ref={endYearRef} className="year-display__year year-display__year--end">
        {displayEnd}
      </span>
    </div>
  );
};

export default YearDisplay;
