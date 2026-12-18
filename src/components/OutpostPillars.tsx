
// import { useEffect, useState } from 'react';
// import {
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
//   Compass,
//   Flame,
//   Leaf,
//   UtensilsCrossed,
// } from 'lucide-react';
// import { useInView } from '@/hooks/useInView';
// import { PLACEHOLDER_IMAGES } from '@/config/placeholder-assets';
// import {
//   bespokeRedPandaExpedition,
//   farmToTableAlpineCuisine,
//   noSingleUsePlastic,
//   traditionalTeaHouseRefurbished,
//   type PlaceholderSection,
// } from '@/data/home-content';

// // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET: section content is dummy copy.

// interface PillarItem {
//   section: PlaceholderSection;
//   image: string;
//   imageAlt: string;
//   practices: string[];
//   icon: typeof Leaf;
//   cta?: {
//     label: string;
//     href: string;
//   };
// }

// const pillars: PillarItem[] = [
//   {
//     section: noSingleUsePlastic,
//     image: PLACEHOLDER_IMAGES.noSingleUsePlastic,
//     imageAlt: 'No single use plastic at Red Panda Outpost',
//     icon: Leaf,
//     practices: [
//       'Refillable water stations across the property',
//       'Biodegradable toiletries and amenities',
//       'Plastic-free packaging and supplies',
//     ],
//   },
//   {
//     section: farmToTableAlpineCuisine,
//     image: PLACEHOLDER_IMAGES.farmToTable,
//     imageAlt: 'Farm to table alpine cuisine at Red Panda Outpost',
//     icon: UtensilsCrossed,
//     practices: [
//       'Seasonal produce from Jaubari and neighbouring villages',
//       'Himalayan flavours served in a rustic dining room',
//       'Morning tea and home-cooked dinners by the bukhari fire',
//     ],
//   },
//   {
//     section: traditionalTeaHouseRefurbished,
//     image: PLACEHOLDER_IMAGES.teaHouse,
//     imageAlt: 'Refurbished traditional tea house at Red Panda Outpost',
//     icon: Flame,
//     practices: [
//       'Restored wooden teahouse interiors',
//       'Stone walls and bukhari hearths',
//       'Hospitality rooted in local heritage',
//     ],
//   },
//   {
//     section: bespokeRedPandaExpedition,
//     image: PLACEHOLDER_IMAGES.redPandaExpedition,
//     imageAlt: 'Bespoke red panda expedition at Red Panda Outpost',
//     icon: Compass,
//     practices: [
//       'Expert local trackers and naturalists',
//       'Tailored to your pace and interests',
//       'Ethical, small-group wildlife observation',
//     ],
//     cta: {
//       label: 'Explore the Expedition',
//       href: '/red-panda-expedition',
//     },
//   },
// ];

// export default function OutpostPillars() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const { ref: sectionRef, inView } = useInView<HTMLDivElement>();

//   const active = pillars[activeIndex];

//   const showPrev = () => {
//     setActiveIndex((current) => (current - 1 + pillars.length) % pillars.length);
//   };

//   const showNext = () => {
//     setActiveIndex((current) => (current + 1) % pillars.length);
//   };

//   useEffect(() => {
//     const syncFromHash = () => {
//       const hash = window.location.hash.replace('#', '');
//       if (!hash) return;
//       const matchedIndex = pillars.findIndex((item) => item.section.id === hash);
//       if (matchedIndex !== -1) {
//         setActiveIndex(matchedIndex);
//       }
//     };

//     syncFromHash();
//     window.addEventListener('hashchange', syncFromHash);
//     return () => window.removeEventListener('hashchange', syncFromHash);
//   }, []);

//   return (
//     <section
//       id="outpost-pillars"
//       className="overflow-hidden bg-stone-bg lg:flex lg:min-h-[calc(100dvh-5.75rem)] lg:items-center"
//     >
//       <div
//         ref={sectionRef}
//         className={`mx-auto flex h-full w-full max-w-7xl flex-col justify-start gap-10 px-5 py-8 transition-all duration-1000 sm:px-6 lg:gap-12 lg:pt-8 lg:pb-8 xl:gap-14 xl:pt-10 xl:pb-10 ${
//           inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
//         }`}
//       >
//         {/* Top bar: section title + 4 interactive pillar tabs */}
//         <div className="shrink-0 space-y-3">
//           <div className="flex flex-wrap items-end justify-between gap-3">
//             <div>
//               <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.28em] text-rust-500">
//                 The Outpost Ethos
//               </p>
//               <h2 className="font-serif text-2xl font-medium leading-tight text-stone-dark sm:text-3xl lg:text-[2rem]">
//                 Sustainability, Dining, Heritage &amp; Expedition
//               </h2>
//             </div>

//             <div className="flex items-center gap-2">
//               <span className="mr-1 text-xs font-medium tracking-[0.2em] text-stone-dark/60">
//                 0{activeIndex + 1} / 0{pillars.length}
//               </span>
//               <button
//                 type="button"
//                 onClick={showPrev}
//                 aria-label="Previous highlight"
//                 className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-dark/15 bg-white text-stone-dark transition-colors hover:border-rust-500 hover:bg-rust-500 hover:text-white"
//               >
//                 <ChevronLeft size={16} />
//               </button>
//               <button
//                 type="button"
//                 onClick={showNext}
//                 aria-label="Next highlight"
//                 className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-dark/15 bg-white text-stone-dark transition-colors hover:border-rust-500 hover:bg-rust-500 hover:text-white"
//               >
//                 <ChevronRight size={16} />
//               </button>
//             </div>
//           </div>

//           {/* 4 Pillar Selector Tabs */}
//           <div
//             role="tablist"
//             aria-label="Outpost highlights"
//             className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3"
//           >
//             {pillars.map((item, idx) => {
//               const Icon = item.icon;
//               const isActive = idx === activeIndex;

//               return (
//                 <button
//                   key={item.section.id}
//                   id={`tab-${item.section.id}`}
//                   type="button"
//                   role="tab"
//                   aria-selected={isActive}
//                   aria-controls="outpost-pillar-panel"
//                   onClick={() => setActiveIndex(idx)}
//                   className={`group flex items-start gap-2.5 rounded-sm border px-3 py-2 text-left transition-all duration-300 xl:py-2.5 ${
//                     isActive
//                       ? 'border-forest-800 bg-forest-800 text-white shadow-md'
//                       : 'border-stone-dark/10 bg-white/80 text-stone-dark hover:border-rust-400/50 hover:bg-white'
//                   }`}
//                 >
//                   <span
//                     className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm transition-colors ${
//                       isActive
//                         ? 'bg-rust-500 text-white'
//                         : 'bg-stone-bg text-rust-500 group-hover:bg-rust-50'
//                     }`}
//                   >
//                     <Icon size={15} />
//                   </span>
//                   <span className="min-w-0">
//                     <span
//                       className={`block text-[10px] font-medium uppercase tracking-[0.2em] ${
//                         isActive ? 'text-rust-200' : 'text-rust-500'
//                       }`}
//                     >
//                       0{idx + 1}
//                     </span>
//                     <span className="line-clamp-2 block font-serif text-sm font-medium leading-snug sm:text-[15px]">
//                       {item.section.title}
//                     </span>
//                   </span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Main Split Showcase */}
//         <div
//           id="outpost-pillar-panel"
//           role="tabpanel"
//           aria-labelledby={`tab-${active.section.id}`}
//           className="relative grid w-full grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16 xl:gap-20"
//         >
//           {/* Preserve section anchor targets */}
//           {pillars.map((item) => (
//             <span key={item.section.id} id={item.section.id} className="sr-only" />
//           ))}

//           {/* Image Panel */}
//           <div className="relative h-64 min-h-0 overflow-hidden rounded-2xl shadow-xl sm:h-80 lg:h-full lg:min-h-[420px]">
//             <img
//               key={active.section.id}
//               src={active.image}
//               alt={active.imageAlt}
//               loading="lazy"
//               className="h-full w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-105"
//             />
//             <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-dark/55 via-transparent to-transparent" />
//             <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
//               <span className="rounded-sm bg-stone-dark/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
//                 {active.section.eyebrow}
//               </span>
//               <div className="flex items-center gap-1.5">
//                 {pillars.map((item, idx) => (
//                   <button
//                     key={item.section.id}
//                     type="button"
//                     aria-label={`Show ${item.section.title}`}
//                     onClick={() => setActiveIndex(idx)}
//                     className={`h-1.5 rounded-full transition-all duration-300 ${
//                       idx === activeIndex
//                         ? 'w-6 bg-rust-400'
//                         : 'w-1.5 bg-white/60 hover:bg-white'
//                     }`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Content Panel */}
//           <div className="flex min-h-0 flex-col justify-center rounded-2xl border border-stone-dark/10 bg-white/85 p-5 shadow-sm sm:p-6 lg:p-8 xl:p-10">
//             <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.28em] text-rust-500 xl:mb-2">
//               {active.section.eyebrow}
//             </p>
//             <h3 className="mb-2.5 font-serif text-2xl font-medium leading-tight text-stone-dark sm:text-3xl lg:text-[1.85rem] xl:mb-3 xl:text-4xl">
//               {active.section.title}
//             </h3>
//             <div className="mb-3 h-px w-14 bg-rust-400 xl:mb-4" />
//             <p className="mb-4 text-sm font-light leading-relaxed text-stone-dark/75 sm:text-[15px] xl:mb-5 xl:text-base">
//               {active.section.body}
//             </p>

//             <ul className="mb-4 space-y-2 xl:mb-5 xl:space-y-2.5">
//               {active.practices.map((practice) => (
//                 <li key={practice} className="flex items-start gap-3">
//                   <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust-500" />
//                   <p className="text-sm font-light leading-snug text-stone-dark/75 xl:leading-relaxed">
//                     {practice}
//                   </p>
//                 </li>
//               ))}
//             </ul>

//             {active.cta && (
//               <div className="mb-3 xl:mb-4">
//                 <a
//                   href={active.cta.href}
//                   className="group inline-flex items-center gap-2 rounded-sm bg-forest-700 px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-forest-800 hover:shadow-lg"
//                 >
//                   {active.cta.label}
//                   <ArrowRight
//                     size={16}
//                     className="transition-transform group-hover:translate-x-1"
//                   />
//                 </a>
//               </div>
//             )}

//             <p className="text-[11px] font-light uppercase tracking-widest leading-relaxed text-stone-dark/35">
//               {active.section.note}
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useRef, useState, type TouchEvent } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Leaf,
  UtensilsCrossed,
} from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import { PLACEHOLDER_IMAGES } from '@/config/placeholder-assets';
import {
  bespokeRedPandaExpedition,
  farmToTableAlpineCuisine,
  noSingleUsePlastic,
  traditionalTeaHouseRefurbished,
  type PlaceholderSection,
} from '@/data/home-content';

// TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET: section content is dummy copy.

interface PillarItem {
  section: PlaceholderSection;
  image: string;
  imageAlt: string;
  practices: string[];
  icon: typeof Leaf;
  cta?: {
    label: string;
    href: string;
  };
}

const pillars: PillarItem[] = [
  {
    section: noSingleUsePlastic,
    image: PLACEHOLDER_IMAGES.noSingleUsePlastic,
    imageAlt: 'No single use plastic at Red Panda Outpost',
    icon: Leaf,
    practices: [
      'Refillable water stations across the property',
      'Biodegradable toiletries and amenities',
      'Plastic-free packaging and supplies',
    ],
  },
  {
    section: farmToTableAlpineCuisine,
    image: PLACEHOLDER_IMAGES.farmToTable,
    imageAlt: 'Farm to table alpine cuisine at Red Panda Outpost',
    icon: UtensilsCrossed,
    practices: [
      'Seasonal produce from Jaubari and neighbouring villages',
      'Himalayan flavours served in a rustic dining room',
      'Morning tea and home-cooked dinners by the bukhari fire',
    ],
  },
  {
    section: traditionalTeaHouseRefurbished,
    image: PLACEHOLDER_IMAGES.teaHouse,
    imageAlt: 'Refurbished traditional tea house at Red Panda Outpost',
    icon: Flame,
    practices: [
      'Restored wooden teahouse interiors',
      'Stone walls and bukhari hearths',
      'Hospitality rooted in local heritage',
    ],
  },
  {
    section: bespokeRedPandaExpedition,
    image: PLACEHOLDER_IMAGES.redPandaExpedition,
    imageAlt: 'Bespoke red panda expedition at Red Panda Outpost',
    icon: Compass,
    practices: [
      'Expert local trackers and naturalists',
      'Tailored to your pace and interests',
      'Ethical, small-group wildlife observation',
    ],
    cta: {
      label: 'Explore the Expedition',
      href: '/red-panda-expedition',
    },
  },
];

const arrowClass =
  'flex h-11 w-11 items-center justify-center rounded-full border border-stone-dark/15 bg-white text-stone-dark transition-colors hover:border-rust-500 hover:bg-rust-500 hover:text-white lg:h-8 lg:w-8';

export default function OutpostPillars() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>();
  const tabListRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const active = pillars[activeIndex];

  const showPrev = () => {
    setActiveIndex((current) => (current - 1 + pillars.length) % pillars.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % pillars.length);
  };

  // Image par swipe karke slide badlo
  const handleTouchStart = (e: TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) showNext();
    else showPrev();
  };

  // Mobile par active tab ko view me rakho (page scroll nahi hoga)
  useEffect(() => {
    const list = tabListRef.current;
    const tab = list?.children[activeIndex] as HTMLElement | undefined;
    if (!list || !tab) return;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }, [activeIndex]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      const matchedIndex = pillars.findIndex((item) => item.section.id === hash);
      if (matchedIndex !== -1) {
        setActiveIndex(matchedIndex);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  return (
    <section
      id="outpost-pillars"
      className="!h-auto shrink-0 bg-stone-bg lg:flex lg:min-h-[calc(100dvh-5.75rem)] lg:items-center lg:overflow-hidden"
    >
      <div
        ref={sectionRef}
        className={`mx-auto flex w-full min-w-0 max-w-7xl flex-col justify-start gap-5 px-4 py-8 transition-all duration-1000 sm:gap-8 sm:px-6 lg:gap-12 lg:px-5 xl:gap-14 xl:py-10 ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {/* Top bar: section title + 4 interactive pillar tabs */}
        <div className="min-w-0 shrink-0 space-y-4 lg:space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.28em] text-rust-500">
                The Outpost Ethos
              </p>
              <h2 className="font-serif text-2xl font-medium leading-tight text-stone-dark sm:text-3xl lg:text-[2rem]">
                Sustainability, Dining, Heritage &amp; Expedition
              </h2>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
              <span className="mr-1 text-xs font-medium tracking-[0.2em] text-stone-dark/60">
                0{activeIndex + 1} / 0{pillars.length}
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={showPrev} aria-label="Previous highlight" className={arrowClass}>
                  <ChevronLeft size={16} />
                </button>
                <button type="button" onClick={showNext} aria-label="Next highlight" className={arrowClass}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Tabs: mobile par horizontal scroll, bade screen par grid */}
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Outpost highlights"
            className="relative -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-3 [&::-webkit-scrollbar]:hidden"
          >
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;

              return (
                <button
                  key={item.section.id}
                  id={`tab-${item.section.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="outpost-pillar-panel"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-[70%] shrink-0 snap-center items-start gap-2.5 rounded-sm border px-3 py-2.5 text-left transition-all duration-300 sm:w-auto sm:shrink lg:py-2 xl:py-2.5 ${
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
          id="outpost-pillar-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.section.id}`}
          className="relative grid w-full grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-16 xl:gap-20"
        >
          {/* Preserve section anchor targets */}
          {pillars.map((item) => (
            <span key={item.section.id} id={item.section.id} className="sr-only" />
          ))}

          {/* Image Panel */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative aspect-[4/3] min-h-0 min-w-0 touch-pan-y overflow-hidden rounded-2xl shadow-xl sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px]"
          >
            <img
              key={active.section.id}
              src={active.image}
              alt={active.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 lg:hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-dark/55 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
              <span className="min-w-0 truncate rounded-sm bg-stone-dark/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-white backdrop-blur-sm sm:text-[11px] sm:tracking-[0.2em]">
                {active.section.eyebrow}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                {pillars.map((item, idx) => (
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
          <div className="flex min-h-0 min-w-0 flex-col justify-center break-words rounded-2xl border border-stone-dark/10 bg-white/85 p-5 shadow-sm sm:p-6 lg:p-8 xl:p-10">
            <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-rust-500 sm:tracking-[0.28em] xl:mb-2">
              {active.section.eyebrow}
            </p>
            <h3 className="mb-2.5 font-serif text-xl font-medium leading-tight text-stone-dark sm:text-3xl lg:text-[1.85rem] xl:mb-3 xl:text-4xl">
              {active.section.title}
            </h3>
            <div className="mb-3 h-px w-14 bg-rust-400 xl:mb-4" />
            <p className="mb-4 text-sm font-light leading-relaxed text-stone-dark/75 sm:text-[15px] xl:mb-5 xl:text-base">
              {active.section.body}
            </p>

            <ul className="mb-4 space-y-2 xl:mb-5 xl:space-y-2.5">
              {active.practices.map((practice) => (
                <li key={practice} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust-500" />
                  <p className="text-sm font-light leading-snug text-stone-dark/75 xl:leading-relaxed">
                    {practice}
                  </p>
                </li>
              ))}
            </ul>

            {active.cta && (
              <div className="mb-3 xl:mb-4">
                <a
                  href={active.cta.href}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest-700 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-forest-800 hover:shadow-lg sm:w-auto sm:py-2.5"
                >
                  {active.cta.label}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            )}

            <p className="text-[11px] font-light uppercase tracking-widest leading-relaxed text-stone-dark/35">
              {active.section.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
