'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GALLERY_PHOTOS, LOCATION, PROPERTY_SPECS, SPECIAL_OFFERS } from '../data/propertyData';
import { ResilientImage } from './ResilientImage';

// The hero previews the first four photos of the tour; the rest live in the gallery.
const HERO_PHOTOS = GALLERY_PHOTOS.slice(0, 4);

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

const PANEL_ID = 'hero-room-panel';
const tabId = (photoId: string) => `hero-room-tab-${photoId}`;
const pad2 = (value: number) => String(value).padStart(2, '0');

export function Hero() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeSlide = HERO_PHOTOS[activeSlideIndex];

  // WAI-ARIA tabs pattern: arrow keys move between tabs (wrapping), Home/End jump
  // to the ends, and only the selected tab sits in the Tab order.
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const count = HERO_PHOTOS.length;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (activeSlideIndex + 1) % count;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (activeSlideIndex - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    if (next === null) return;

    event.preventDefault();
    setActiveSlideIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="top" className="bg-oak-deep text-white">
      <div className="max-w-300 mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Asymmetric 12-column hero with live room-view switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-mono tracking-wide text-gold mb-5">
                {LOCATION.locality} <span aria-hidden="true">/</span> {LOCATION.range}{' '}
                <span aria-hidden="true">/</span> {LOCATION.tagline}
              </p>

              <h1 className="text-[clamp(2.4rem,4.3vw,3.7rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white mb-6">
                Wake up in the pines above Bhimtal, not another mall road.
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.65] text-white/80 max-w-[42ch] mb-8 tracking-[0.005em]">
                A private stone-and-deodar upper suite tucked in the pine hills with its own lake-facing daybed deck, 150 Mbps fiber, a kitchenette with groceries included, and a real wood fireplace.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#reserve"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-oak-deep bg-gold rounded-xl hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING}`}
                >
                  Send an Enquiry
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#attractions"
                  className={`inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white border border-white/25 rounded-xl hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING}`}
                >
                  See Bhimtal Spots
                </a>
              </div>

              {/* Interactive live room switcher */}
              <div className="pt-5 border-t border-white/12">
                <p id="hero-room-tabs-label" className="text-xs text-white/75 mb-2.5">
                  Preview the room right here
                </p>
                <div
                  role="tablist"
                  aria-labelledby="hero-room-tabs-label"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white/8 rounded-xl border border-white/12"
                >
                  {HERO_PHOTOS.map((photo, index) => {
                    const isSelected = index === activeSlideIndex;
                    return (
                      <button
                        key={photo.id}
                        ref={(node) => {
                          tabRefs.current[index] = node;
                        }}
                        id={tabId(photo.id)}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={PANEL_ID}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => setActiveSlideIndex(index)}
                        onKeyDown={handleTabKeyDown}
                        className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING} ${
                          isSelected
                            ? 'text-oak-deep'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-room-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            aria-hidden="true"
                            className="absolute inset-0 bg-gold rounded-lg z-0"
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
            <div
              id={PANEL_ID}
              role="tabpanel"
              aria-labelledby={tabId(activeSlide.id)}
              className="relative w-full aspect-16/10 lg:aspect-auto lg:h-full min-h-80 sm:min-h-105 rounded-2xl overflow-hidden border border-white/15 bg-oak-mid"
            >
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
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono tabular-nums text-gold mb-1">
                  {pad2(activeSlideIndex + 1)} / {pad2(HERO_PHOTOS.length)} · {activeSlide.area}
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

      {/* High-contrast sunlit gold 4-column spec strip below the hero split, with offers in a centred row */}
      <div className="bg-gold text-oak-deep border-y border-oak-deep/15">
        <div className="max-w-300 mx-auto px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-8">
          {PROPERTY_SPECS.map((spec) => (
            <div key={spec.label} className="flex flex-col items-center text-center">
              <span className="text-xs font-mono font-medium text-oak-deep/75 mb-1">
                {spec.label}
              </span>
              <span className="font-display text-2xl sm:text-[28px] font-extrabold leading-none tracking-tight tabular-nums">
                {spec.value}
              </span>
              <span className="text-xs font-medium text-oak-deep/85 mt-1.5">
                {spec.note}
              </span>
            </div>
          ))}
        </div>
        {SPECIAL_OFFERS.length > 0 && (
          <div className="max-w-300 mx-auto px-5 sm:px-8 pb-6">
            <ul className="pt-5 border-t border-oak-deep/15 flex flex-wrap items-center justify-center gap-2.5">
              {SPECIAL_OFFERS.map((offer) => (
                <li
                  key={offer}
                  className="px-3 py-1.5 text-xs font-semibold text-center text-gold bg-oak-deep rounded-lg"
                >
                  {offer}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
