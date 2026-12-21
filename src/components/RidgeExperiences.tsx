import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Bird,
  ChevronLeft,
  ChevronRight,
  Mountain,
  Sunrise,
} from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import {
  birdsAndBirdwatching,
  hikingAndNatureTrails,
  lamaChanting,
  ridgeStay,
  type PlaceholderSection,
} from '@/data/home-content';

// TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET: section content is dummy copy.

interface ExperienceItem {
  section: PlaceholderSection;
  image: string;
  imageAlt: string;
  highlights: string[];
  icon: typeof Sunrise;
  cta?: {
    label: string;
    href: string;
  };
}

const experiences: ExperienceItem[] = [
  {
    section: lamaChanting,
    image: '/images/lama-img.jpg',
    imageAlt: 'Dawn light over the Eastern Himalayas near Jaubari',
    icon: Sunrise,
    highlights: [
      'Early morning resonance from the nearby monastery',
      'First light breaking across the Eastern Himalayan ridges',
      'Unrushed, quiet start to your day in the mountains',
    ],
  },
  {
    section: birdsAndBirdwatching,
    image: '/images/birds-img.jpg',
    imageAlt: 'Himalayan birdlife around Red Panda Outpost',
    icon: Bird,
    highlights: [
      'Oak and rhododendron forests rich with Himalayan birdlife',
      'Slow, unhurried mornings with spotters and field guides',
      'Ethical observation without disturbing natural behaviour',
    ],
  },
  {
    section: hikingAndNatureTrails,
    image: '/images/eastern-himalayas.webp',
    imageAlt: 'Misty ridgelines and nature trails above Jaubari',
    icon: Mountain,
    highlights: [
      'Direct doorstep access to misty forest trails',
      'Walks through rhododendron groves and oak woodlands',
      'Short nature strolls or longer Singalila ridge paths',
    ],
  },
  {
    section: ridgeStay,
    image: '/images/stay.jpg',
    imageAlt: 'Cosy wooden room interior at Red Panda Outpost',
    icon: BedDouble,
    highlights: [
      'Six thoughtfully designed rooms with attached bathrooms',
      'Warm wooden interiors and cosy bukhari hearth evenings',
      'Home-style Himalayan meals and intimate hospitality',
    ],
    cta: {
      label: 'Explore Accommodation',
      href: '/accommodation-at-red-panda',
    },
  },
];

const AUTO_ADVANCE_MS = 5000;

export default function RidgeExperiences({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>();

  const active = experiences[activeIndex];

  const showPrev = () => {
    setActiveIndex((current) => (current - 1 + experiences.length) % experiences.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % experiences.length);
  };

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      const matchedIndex = experiences.findIndex((item) => item.section.id === hash);
      if (matchedIndex !== -1) {
        setActiveIndex(matchedIndex);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % experiences.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const content = (
    <div
      ref={sectionRef}
      className={
        embedded
          ? `mx-auto flex w-full flex-col justify-start gap-8 transition-all duration-1000 lg:gap-10 ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`
          : `mx-auto flex h-full w-full max-w-7xl flex-col justify-start gap-10 px-5 py-8 transition-all duration-1000 sm:px-6 lg:gap-12 lg:pt-8 lg:pb-8 xl:gap-14 xl:pt-10 xl:pb-10 ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`
      }
    >
        {/* Top bar: section title + 4 interactive experience tabs */}
        <div className="shrink-0 space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.28em] text-rust-500">
                Life on the Ridge
              </p>
              <h2 className="font-serif text-2xl font-medium leading-tight text-stone-dark sm:text-3xl lg:text-[2rem]">
                Dawn, birds, and the trails
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-1 text-xs font-medium tracking-[0.2em] text-stone-dark/60">
                0{activeIndex + 1} / 0{experiences.length}
              </span>
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous experience"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-dark/15 bg-white text-stone-dark transition-colors hover:border-rust-500 hover:bg-rust-500 hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next experience"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-dark/15 bg-white text-stone-dark transition-colors hover:border-rust-500 hover:bg-rust-500 hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* 4 Tab Selector Cards */}
          <div
            role="tablist"
            aria-label="Life on the Ridge highlights"
            className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3"
          >
            {experiences.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;

              return (
                <button
                  key={item.section.id}
                  id={`tab-${item.section.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="ridge-experience-panel"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex items-start gap-2.5 rounded-sm border px-3 py-2 text-left transition-all duration-300 xl:py-2.5 ${
                    isActive
                      ? 'border-forest-800 bg-forest-800 text-white shadow-md'
                      : 'border-stone-dark/10 bg-white/80 text-stone-dark hover:border-rust-400/50 hover:bg-white'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm transition-colors ${
                      isActive
                        ? 'bg-rust-500 text-white'
                        : 'bg-stone-bg text-rust-500 group-hover:bg-rust-50'
                    }`}
                  >
                    <Icon size={15} />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[10px] font-medium uppercase tracking-[0.2em] ${
                        isActive ? 'text-rust-200' : 'text-rust-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="line-clamp-2 block font-serif text-sm font-medium leading-snug sm:text-[15px]">
                      {item.section.title}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Showcase */}
        <div
          id="ridge-experience-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.section.id}`}
          className="relative grid w-full grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16 xl:gap-20"
        >
          {/* Preserve section anchor targets */}
          {experiences.map((item) => (
            <span key={item.section.id} id={item.section.id} className="sr-only" />
          ))}

          {/* Image Panel */}
          <div className="relative h-64 min-h-0 overflow-hidden rounded-2xl shadow-xl sm:h-80 lg:h-full lg:min-h-[420px]">
            <img
              key={active.section.id}
              src={active.image}
              alt={active.imageAlt}
              loading="lazy"
              className="h-full w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-dark/55 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
              <span className="rounded-sm bg-stone-dark/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                {active.section.eyebrow}
              </span>
              <div className="flex items-center gap-1.5">
                {experiences.map((item, idx) => (
                  <button
                    key={item.section.id}
                    type="button"
                    aria-label={`Show ${item.section.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-6 bg-rust-400'
                        : 'w-1.5 bg-white/60 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Content Panel */}
          <div className="flex min-h-0 flex-col justify-center rounded-2xl border border-stone-dark/10 bg-white/85 p-5 shadow-sm sm:p-6 lg:p-8 xl:p-10">
            <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.28em] text-rust-500 xl:mb-2">
              {active.section.eyebrow}
            </p>
            <h3 className="mb-2.5 font-serif text-2xl font-medium leading-tight text-stone-dark sm:text-3xl lg:text-[1.85rem] xl:mb-3 xl:text-4xl">
              {active.section.title}
            </h3>
            <div className="mb-3 h-px w-14 bg-rust-400 xl:mb-4" />
            <p className="mb-4 text-sm font-light leading-relaxed text-stone-dark/75 sm:text-[15px] xl:mb-5 xl:text-base">
              {active.section.body}
            </p>

            <ul className="mb-4 space-y-2 xl:mb-5 xl:space-y-2.5">
              {active.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust-500" />
                  <p className="text-sm font-light leading-snug text-stone-dark/75 xl:leading-relaxed">
                    {highlight}
                  </p>
                </li>
              ))}
            </ul>

            {active.cta && (
              <div className="mb-3 xl:mb-4">
                <a
                  href={active.cta.href}
                  className="group inline-flex items-center gap-2 rounded-sm bg-forest-700 px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-forest-800 hover:shadow-lg"
                >
                  {active.cta.label}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            )}

            
          </div>
        </div>
    </div>
  );

  if (embedded) {
    return (
      <div id="ridge-experiences" className="w-full">
        {content}
      </div>
    );
  }

  return (
    <section
      id="ridge-experiences"
      className="overflow-hidden bg-stone-bg lg:flex lg:min-h-[calc(100dvh-5.75rem)] lg:items-center"
    >
      {content}
    </section>
  );
}
