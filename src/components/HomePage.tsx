'use client';

import { useState } from 'react';
import { BhimtalGuide } from './BhimtalGuide';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { StayDetailsAndBooking } from './StayDetailsAndBooking';
import { SuiteShowcase } from './SuiteShowcase';

export function HomePage() {
  const [savedSpots, setSavedSpots] = useState<string[]>(['Bhimtal Lake & Island']);

  const handleToggleSaveSpot = (spotName: string) => {
    setSavedSpots((prev) =>
      prev.includes(spotName)
        ? prev.filter((item) => item !== spotName)
        : [...prev, spotName]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Header />
      <main className="flex-1">
        <Hero />
        <SuiteShowcase />
        <BhimtalGuide
          savedSpots={savedSpots}
          onToggleSaveSpot={handleToggleSaveSpot}
        />
        <StayDetailsAndBooking
          savedSpots={savedSpots}
          onRemoveSpot={handleToggleSaveSpot}
        />
      </main>
      <Footer />
    </div>
  );
}
