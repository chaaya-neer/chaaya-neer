'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GALLERY_PHOTOS, PROPERTY_SPECS } from '../data/propertyData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const activeSlide = GALLERY_PHOTOS[activeSlideIndex];

  return (
    <section id="top" className="bg-[var(--color-oak-deep)] text-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Asymmetric 12-column hero with live room-view switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-mono tracking-wide text-[var(--color-gold)] mb-5">
                Bhimtal, Uttarakhand <span aria-hidden="true">/</span> 1,370 m{' '}
                <span aria-hidden="true">/</span> Private Lake Suite
              </p>

              <h1 className="text-[clamp(2.4rem,4.3vw,3.7rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white mb-6">
                Wake up above Bhimtal Lake, not another mall road.
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.65] text-white/80 max-w-[42ch] mb-8 tracking-[0.005em]">
                A private stone-and-deodar upper suite tucked in the pine hills with its own lake-facing daybed deck, 150 Mbps fiber, homemade Kumaoni breakfast, and a real wood fireplace.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#reserve"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[var(--color-oak-deep)] bg-[var(--color-gold)] rounded-xl hover:bg-[var(--color-gold-hover)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  Estimate Your Trip
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#attractions"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white border border-white/25 rounded-xl hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  See Bhimtal Spots
                </a>
              </div>

              {/* Interactive live room switcher */}
              <div className="pt-5 border-t border-white/12">
                <p className="text-xs text-white/60 mb-2.5">Preview the room right here</p>
                <div
                  role="tablist"
                  aria-label="Preview suite areas"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white/8 rounded-xl border border-white/12"
                >
                  {GALLERY_PHOTOS.map((photo, index) => {
                    const isSelected = index === activeSlideIndex;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveSlideIndex(index)}
                        className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] ${
                          isSelected
                            ? 'text-[var(--color-oak-deep)]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-room-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-0 bg-[var(--color-gold)] rounded-lg -z-0"
                          />
                        )}
                        <span className="relative z-10">{photo.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-white/15 bg-[var(--color-oak-mid)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <ResilientImage
                    src={activeSlide.src}
                    alt={activeSlide.title}
                    fallbackTitle={activeSlide.title}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono tabular-nums text-[var(--color-gold)] mb-1">
                  0{activeSlideIndex + 1} / 0{GALLERY_PHOTOS.length} · {activeSlide.area}
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                  {activeSlide.title}
                </p>
                <p className="text-xs sm:text-sm text-white/85 mt-1">
                  {activeSlide.vibeLine}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-contrast sunlit gold 4-column spec strip below the hero split */}
      <div className="bg-[var(--color-gold)] text-[var(--color-oak-deep)] border-y border-[var(--color-oak-deep)]/15">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-8">
          {PROPERTY_SPECS.map((spec) => (
            <div key={spec.label} className="flex flex-col">
              <span className="text-xs font-mono font-medium text-[var(--color-oak-deep)]/75 mb-1">
                {spec.label}
              </span>
              <span className="font-display text-2xl sm:text-[28px] font-extrabold leading-none tracking-tight tabular-nums">
                {spec.value}
              </span>
              <span className="text-xs font-medium text-[var(--color-oak-deep)]/85 mt-1.5">
                {spec.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
