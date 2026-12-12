'use client';

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DEFAULT_SAVED_SPOTS } from '../data/propertyData';
import { BhimtalGuide } from './BhimtalGuide';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { StayDetailsAndBooking } from './StayDetailsAndBooking';
import { StayPromise } from './StayPromise';
import { SuiteShowcase } from './SuiteShowcase';

export function HomePage() {
  const [savedSpots, setSavedSpots] = useState<string[]>(DEFAULT_SAVED_SPOTS);

  const handleToggleSaveSpot = useCallback((spotName: string) => {
    setSavedSpots((prev) =>
      prev.includes(spotName)
        ? prev.filter((item) => item !== spotName)
        : [...prev, spotName]
    );
  }, []);

  return (
    // reducedMotion="user" makes every motion/react animation respect the OS
    // "reduce motion" setting (the CSS rule in globals.css only covers CSS animations).
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-gold focus:text-oak-deep focus:text-sm focus:font-bold focus:outline-2 focus:outline-offset-2 focus:outline-oak-deep"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Hero />
          <SuiteShowcase />
          <StayPromise />
          <BhimtalGuide
            savedSpots={savedSpots}
            onToggleSaveSpot={handleToggleSaveSpot}
          />
          <StayDetailsAndBooking savedSpots={savedSpots} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
