import { useInView } from '@/hooks/useInView';
import { PLACEHOLDER_IMAGES } from '@/config/placeholder-assets';
import { traditionalTeaHouseRefurbished } from '@/data/home-content';

// TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET: section content is dummy copy.

const practices = [
  'Restored wooden teahouse interiors',
  'Stone walls and bukhari hearths',
  'Hospitality rooted in local heritage',
];

export default function TraditionalTeaHouseRefurbished() {
  const { ref: textRef, inView: textInView } = useInView<HTMLDivElement>();
  const { ref: imgRef, inView: imgInView } = useInView<HTMLDivElement>();

  return (
    <section
      id={traditionalTeaHouseRefurbished.id}
      className="py-24 md:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <div
            ref={imgRef}
            className={`relative transition-all duration-1000 ${
              imgInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
              <img
                src={PLACEHOLDER_IMAGES.teaHouse}
                alt="Refurbished traditional tea house at Red Panda Outpost"
                loading="lazy"
                className="w-full h-[560px] object-cover"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-rust-400/40 rounded-sm hidden md:block" />
          </div>

          {/* Content side */}
          <div
            ref={textRef}
            className={`transition-all duration-1000 ${
              textInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              {traditionalTeaHouseRefurbished.eyebrow}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
              {traditionalTeaHouseRefurbished.title}
            </h2>
            <div className="w-16 h-px bg-rust-400 mb-8" />
            <p className="text-stone-dark/75 text-lg leading-relaxed mb-8 font-light">
              {traditionalTeaHouseRefurbished.body}
            </p>
            <ul className="space-y-4 mb-8">
              {practices.map((practice) => (
                <li key={practice} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-rust-500" />
                  <p className="text-stone-dark/70 text-base font-light leading-relaxed">
                    {practice}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-xs text-stone-dark/30 font-light uppercase tracking-widest leading-relaxed">
              {traditionalTeaHouseRefurbished.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
