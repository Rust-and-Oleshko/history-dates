import React, { useState, useCallback, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { HistoricalPeriod } from '../types';
import { historicalPeriods } from '../data/periods';
import CircleNavigation from './CircleNavigation';
import YearDisplay from './YearDisplay';
import PeriodNavigation from './PeriodNavigation';
import EventSlider from './EventSlider';
import './HistoricalDates.scss';

interface HistoricalDatesProps {
  periods?: HistoricalPeriod[];
}

const HistoricalDates: React.FC<HistoricalDatesProps> = ({ periods = historicalPeriods }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const componentRef = useRef<HTMLDivElement>(null);

  const activePeriod = periods[activeIndex];

  const animateSliderTransition = useCallback((callback: () => void) => {
    if (!sliderContainerRef.current) {
      callback();
      return;
    }

    setIsAnimating(true);

    gsap.to(sliderContainerRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        callback();
        gsap.to(sliderContainerRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
          onComplete: () => setIsAnimating(false),
        });
      },
    });
  }, []);

  const handlePeriodChange = useCallback((index: number) => {
    if (index === activeIndex || isAnimating) return;
    animateSliderTransition(() => {
      setActiveIndex(index);
    });
  }, [activeIndex, isAnimating, animateSliderTransition]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      handlePeriodChange(activeIndex - 1);
    }
  }, [activeIndex, handlePeriodChange]);

  const handleNext = useCallback(() => {
    if (activeIndex < periods.length - 1) {
      handlePeriodChange(activeIndex + 1);
    }
  }, [activeIndex, periods.length, handlePeriodChange]);

  useEffect(() => {
    if (componentRef.current) {
      gsap.fromTo(
        componentRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <div className="historical-dates" ref={componentRef}>
      {/* Декоративные линии */}
      <div className="historical-dates__decorations">
        <div className="historical-dates__vertical-line historical-dates__vertical-line--left" />
        <div className="historical-dates__vertical-line historical-dates__vertical-line--center" />
        <div className="historical-dates__vertical-line historical-dates__vertical-line--right" />
        <div className="historical-dates__horizontal-line" />
      </div>

      {/* Заголовок */}
      <div className="historical-dates__header">
        <div className="historical-dates__accent-line" />
        <h1 className="historical-dates__title">
          Исторические
          <br />
          даты
        </h1>
      </div>

      {/* Основной контент */}
      <div className="historical-dates__main">
        {/* Круговая навигация с годами */}
        <div className="historical-dates__circle-area">
          <CircleNavigation
            periods={periods}
            activeIndex={activeIndex}
            hoveredIndex={hoveredIndex}
            onSelect={handlePeriodChange}
            onHover={setHoveredIndex}
          />
          <YearDisplay
            startYear={activePeriod.startYear}
            endYear={activePeriod.endYear}
          />
        </div>
      </div>

      {/* Навигация периодов */}
      <PeriodNavigation
        currentIndex={activeIndex}
        totalCount={periods.length}
        category={activePeriod.category}
        onPrev={handlePrev}
        onNext={handleNext}
        canGoPrev={activeIndex > 0}
        canGoNext={activeIndex < periods.length - 1}
      />

      {/* Слайдер событий */}
      <div className="historical-dates__slider-wrapper" ref={sliderContainerRef}>
        <EventSlider events={activePeriod.events} key={activePeriod.id} />
      </div>
    </div>
  );
};

export default HistoricalDates;
