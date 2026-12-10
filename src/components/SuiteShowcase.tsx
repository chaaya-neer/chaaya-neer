'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_PHOTOS, ROOM_TABS } from '../data/propertyData';
import { ResilientImage } from './ResilientImage';

export function SuiteShowcase() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeTabId, setActiveTabId] = useState<string>(ROOM_TABS[0].id);

  const activeTab = ROOM_TABS.find((tab) => tab.id === activeTabId) ?? ROOM_TABS[0];

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section id="suite" className="py-16 lg:py-24 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-3">
              Inside Deodar House <span aria-hidden="true">/</span> Upper Floor Private Suite
            </p>
            <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[var(--color-ink)]">
              Not a sterile resort room. A real mountain sanctuary.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Built from dressed local stone and reclaimed Himalayan cedar, with big French doors that pull the pine forest straight into your morning routine.
            </p>
          </div>
        </div>

        {/* Asymmetric Visual Bento Gallery (#gallery) */}
        <div id="gallery" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-5 mb-14 lg:mb-20">
          {/* Primary wide photo */}
          <figure className="lg:col-span-7 group">
            <button
              type="button"
              onClick={() => setLightboxIndex(1)}
              aria-label={`Inspect ${GALLERY_PHOTOS[1].title} full screen`}
              className="relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-surface-tint)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-oak-deep)]"
            >
              <ResilientImage
                src={GALLERY_PHOTOS[1].src}
                alt={GALLERY_PHOTOS[1].title}
                fallbackTitle={GALLERY_PHOTOS[1].title}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono tabular-nums text-[var(--color-gold)] mb-1">
                  {GALLERY_PHOTOS[1].area}
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">
                  {GALLERY_PHOTOS[1].title}
                </p>
              </div>
              <span className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-black/60 text-white group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-oak-deep)] transition-colors duration-150">
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </figure>

          {/* Right column: Hearth photo + bold dark tour launch card */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            <figure className="group flex-1">
              <button
                type="button"
                onClick={() => setLightboxIndex(2)}
                aria-label={`Inspect ${GALLERY_PHOTOS[2].title} full screen`}
                className="relative block w-full aspect-[4/3] lg:h-full rounded-2xl overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-surface-tint)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-oak-deep)]"
              >
                <ResilientImage
                  src={GALLERY_PHOTOS[2].src}
                  alt={GALLERY_PHOTOS[2].title}
                  fallbackTitle={GALLERY_PHOTOS[2].title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
                  <p className="text-xs font-mono tabular-nums text-[var(--color-gold)] mb-1">
                    {GALLERY_PHOTOS[2].area}
                  </p>
                  <p className="font-display text-lg sm:text-xl font-bold text-white">
                    {GALLERY_PHOTOS[2].title}
                  </p>
                </div>
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-black/60 text-white group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-oak-deep)] transition-colors duration-150">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </figure>

            <div className="bg-[var(--color-oak-deep)] text-white rounded-2xl p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[var(--color-gold)] mb-1">
                  Fullscreen Gallery · 3 Spaces
                </p>
                <p className="font-display text-lg font-bold leading-snug">
                  Tour the deck, king loft & fireplace nook
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[var(--color-oak-deep)] bg-[var(--color-gold)] rounded-xl hover:bg-[var(--color-gold-hover)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              >
                Open Tour
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Room Breakdown with Spring Tabs */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-7 mb-7 border-b border-[var(--color-hairline)]">
            <div>
              <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-1.5">
                Room Breakdown
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--color-ink)]">
                Everything dialed in for couples & remote weeks
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Explore suite amenities"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[var(--color-surface-tint)] rounded-xl self-start"
            >
              {ROOM_TABS.map((tab) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative px-3.5 py-2 text-xs font-bold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-oak-deep)] ${
                      isSelected
                        ? 'text-white'
                        : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="room-amenity-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[var(--color-oak-deep)] rounded-lg -z-0"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              <div className="lg:col-span-4 bg-[var(--color-oak-deep)] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-[var(--color-gold)]">
                    Key Spec · {activeTab.label}
                  </span>
                  <p className="font-display text-4xl sm:text-5xl font-extrabold text-[var(--color-gold)] tracking-tight mt-4 tabular-nums">
                    {activeTab.metricValue}
                  </p>
                  <p className="text-sm font-medium text-white/85 mt-2">
                    {activeTab.metricLabel}
                  </p>
                </div>
                <p className="text-xs text-white/65 mt-8 pt-4 border-t border-white/15">
                  Included for all guests · Zero surprise add-on fees for Wi-Fi, parking, or breakfast.
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-center">
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mb-3">
                  {activeTab.headline}
                </h4>
                <p className="text-[15px] text-[var(--color-ink-secondary)] leading-relaxed mb-6 max-w-[60ch]">
                  {activeTab.copy}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeTab.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-ink)] bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl p-3.5 leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[var(--color-cobalt)] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#120f0a]/94 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[var(--color-oak-deep)] text-white rounded-2xl overflow-hidden border border-white/15"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-black/70 text-white hover:bg-[var(--color-gold)] hover:text-[var(--color-oak-deep)] transition-colors duration-150 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-mono tabular-nums text-[var(--color-gold)] mb-1">
                  0{lightboxIndex + 1} / 0{GALLERY_PHOTOS.length} · {activePhoto.area}
                </p>
                <h4 className="font-display text-2xl font-bold text-white">
                  {activePhoto.title}
                </h4>
                <p className="text-sm text-white/75 mt-1 max-w-xl">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Next photo"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
