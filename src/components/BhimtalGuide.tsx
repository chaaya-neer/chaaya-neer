'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Bookmark, BookmarkCheck, ChevronDown, ChevronUp } from 'lucide-react';
import {
  type AttractionCategory,
  DIRECTORY_ATTRACTIONS,
  FEATURED_ATTRACTIONS,
  ITINERARY_DAYS,
  SEASONS,
} from '../data/propertyData';
import { ResilientImage } from './ResilientImage';

const CATEGORY_TABS: { id: AttractionCategory; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'lakes', label: 'Lakes & Kayaks' },
  { id: 'trails', label: 'Forest & Trails' },
  { id: 'heritage', label: 'Old-School Gems' },
];

interface BhimtalGuideProps {
  savedSpots: string[];
  onToggleSaveSpot: (name: string) => void;
}

export function BhimtalGuide({ savedSpots, onToggleSaveSpot }: BhimtalGuideProps) {
  const [activeCategory, setActiveCategory] = useState<AttractionCategory>('all');
  const [openHostNotes, setOpenHostNotes] = useState<Record<string, boolean>>({});
  const [expandedDirId, setExpandedDirId] = useState<string | null>('bhimeshwar-temple');
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const filteredFeatured =
    activeCategory === 'all'
      ? FEATURED_ATTRACTIONS
      : FEATURED_ATTRACTIONS.filter((item) => item.category === activeCategory);

  const filteredDirectory =
    activeCategory === 'all'
      ? DIRECTORY_ATTRACTIONS
      : DIRECTORY_ATTRACTIONS.filter((item) => item.category === activeCategory);

  const activeItinerary =
    ITINERARY_DAYS.find((item) => item.day === selectedDay) ?? ITINERARY_DAYS[0];

  const toggleHostNote = (id: string) => {
    setOpenHostNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="attractions"
      className="py-16 lg:py-24 bg-[var(--color-surface-tint)] border-y border-[var(--color-hairline)] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header + Spring-animated Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-3">
              The Bhimtal Bucket List <span aria-hidden="true">/</span> Zero Tourist Traps
            </p>
            <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[var(--color-ink)] mb-3">
              Lakes, secret forest loops & sunset spots nearby
            </h2>
            <p className="text-[15px] text-[var(--color-ink-secondary)] leading-relaxed">
              Bookmark any spot you want to hit — we’ll attach your shortlist straight to your booking inquiry so we can line up timings, trails, or a local cab.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Bhimtal attractions"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-xl self-start lg:self-end"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-bold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-oak-deep)] ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="guide-category-tab"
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

        {/* Featured Landscape Cards with Bookmarking & Local Cheat Code */}
        {filteredFeatured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {filteredFeatured.map((spot) => {
              const noteOpen = Boolean(openHostNotes[spot.id]);
              const isSaved = savedSpots.includes(spot.name);

              return (
                <article
                  key={spot.id}
                  className="group bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] bg-[var(--color-oak-deep)] overflow-hidden">
                    <ResilientImage
                      src={spot.image}
                      alt={`${spot.name} near Bhimtal`}
                      fallbackTitle={spot.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-5 py-4 flex items-end justify-between gap-2">
                      <span className="text-xs font-mono tabular-nums text-[var(--color-gold)] font-medium">
                        {spot.distanceKm} · {spot.travelTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSaveSpot(spot.name)}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] ${
                          isSaved
                            ? 'bg-[var(--color-gold)] text-[var(--color-oak-deep)]'
                            : 'bg-black/65 text-white hover:bg-black/85'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            Save
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-mono text-[var(--color-ink-muted)] mb-1.5">
                      {spot.categoryLabel} <span aria-hidden="true">·</span> Best {spot.bestTime}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[var(--color-ink)] mb-2.5">
                      {spot.name}
                    </h3>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed mb-5 flex-1">
                      {spot.summary}
                    </p>

                    <div className="pt-4 border-t border-[var(--color-hairline)] flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => toggleHostNote(spot.id)}
                        aria-expanded={noteOpen}
                        className="w-full flex items-center justify-between text-xs font-bold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-hover)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-oak-deep)]"
                      >
                        <span>{noteOpen ? 'Hide Local Cheat Code' : 'Read Local Cheat Code'}</span>
                        {noteOpen ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      {noteOpen && (
                        <p className="text-xs leading-relaxed text-[var(--color-oak-deep)] bg-[var(--color-gold)]/45 rounded-xl p-3.5 font-medium">
                          {spot.hostNote}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Filterable Directory of Extra Local Gems */}
        {filteredDirectory.length > 0 && (
          <div className="mb-16">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--color-ink)]">
                Underrated side quests within 15 minutes
              </h3>
              <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)]">
                {savedSpots.length} {savedSpots.length === 1 ? 'spot' : 'spots'} saved to your trip
              </span>
            </div>

            <div className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-2xl divide-y divide-[var(--color-hairline)] overflow-hidden">
              {filteredDirectory.map((place) => {
                const isExpanded = expandedDirId === place.id;
                const isSaved = savedSpots.includes(place.name);

                return (
                  <div key={place.id}>
                    <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--color-canvas)]/70 transition-colors duration-150">
                      <button
                        type="button"
                        onClick={() => setExpandedDirId(isExpanded ? null : place.id)}
                        aria-expanded={isExpanded}
                        className="flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-oak-deep)]"
                      >
                        <h4 className="font-display text-xl font-bold text-[var(--color-ink)]">
                          {place.name}
                        </h4>
                        <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                          {place.categoryLabel} <span aria-hidden="true">·</span>{' '}
                          {place.elevationOrEra} <span aria-hidden="true">·</span>{' '}
                          <span className="font-mono tabular-nums">
                            {place.distanceKm} ({place.travelTime})
                          </span>
                        </p>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleSaveSpot(place.name)}
                          aria-pressed={isSaved}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            isSaved
                              ? 'bg-[var(--color-oak-deep)] text-[var(--color-gold)] border-[var(--color-oak-deep)]'
                              : 'bg-[var(--color-canvas)] text-[var(--color-ink)] border-[var(--color-hairline)] hover:border-[var(--color-oak-deep)]'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              Saved
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                              Save
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedDirId(isExpanded ? null : place.id)}
                          aria-label={isExpanded ? `Collapse ${place.name}` : `Expand ${place.name}`}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-tint)] cursor-pointer"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-6 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <p className="lg:col-span-7 text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                          {place.summary}
                        </p>
                        <div className="lg:col-span-5 bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl p-4">
                          <p className="text-xs font-mono tabular-nums text-[var(--color-cobalt)] font-semibold mb-1">
                            Best window · {place.bestTime}
                          </p>
                          <p className="text-xs text-[var(--color-ink)] leading-relaxed">
                            {place.hostTip}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bold Deep-Pine 3-Day Weekend Planner + Seasons */}
        <div className="bg-[var(--color-oak-deep)] text-white rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs font-mono text-[var(--color-gold)] mb-2">
                  Steal This Itinerary
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  How to spend 3 days here
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Choose itinerary day"
                className="inline-flex items-center gap-1 p-1 bg-white/10 rounded-xl self-start"
              >
                {ITINERARY_DAYS.map((item) => {
                  const isSelected = item.day === selectedDay;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDay(item.day)}
                      className={`relative px-3.5 py-2 text-xs font-mono font-bold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'text-[var(--color-oak-deep)]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="itinerary-day-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-[var(--color-gold)] rounded-lg -z-0"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/6 border border-white/12 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-white/12">
                <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {activeItinerary.title}
                </h4>
                <span className="text-xs font-mono text-[var(--color-gold)]">
                  {activeItinerary.pace}
                </span>
              </div>

              <ol className="space-y-4">
                {activeItinerary.stops.map((stop) => (
                  <li key={stop.time} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <span className="sm:col-span-2 font-mono text-xs font-semibold tabular-nums text-[var(--color-gold)] pt-0.5">
                      {stop.time}
                    </span>
                    <div className="sm:col-span-10">
                      <p className="text-sm font-bold text-white">{stop.place}</p>
                      <p className="text-xs sm:text-sm text-white/75 mt-0.5 leading-relaxed">
                        {stop.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-[var(--color-gold)] mb-2">
                Weather Check
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-6">
                Bhimtal year-round
              </h3>

              <div className="divide-y divide-white/12 border-t border-b border-white/12">
                {SEASONS.map((item) => (
                  <div key={item.season} className="py-4">
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <span className="text-sm font-bold text-white">{item.season}</span>
                      <span className="text-xs font-mono font-semibold tabular-nums text-[var(--color-gold)]">
                        {item.temp}
                      </span>
                    </div>
                    <p className="text-xs text-white/75 leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
