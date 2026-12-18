import { ArrowRight } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import { PLACEHOLDER_IMAGES } from '@/config/placeholder-assets';
import { bespokeRedPandaExpedition } from '@/data/home-content';

// TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET: section content is dummy copy.

const practices = [
  'Expert local trackers and naturalists',
  'Tailored to your pace and interests',
  'Ethical, small-group wildlife observation',
];

export default function BespokeRedPandaExpedition() {
  const { ref: textRef, inView: textInView } = useInView<HTMLDivElement>();
  const { ref: imgRef, inView: imgInView } = useInView<HTMLDivElement>();

  return (
    <section
      id={bespokeRedPandaExpedition.id}
      className="py-24 md:py-32 bg-stone-bg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content side */}
          <div
            ref={textRef}
            className={`transition-all duration-1000 ${
              textInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              {bespokeRedPandaExpedition.eyebrow}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
              {bespokeRedPandaExpedition.title}
            </h2>
            <div className="w-16 h-px bg-rust-400 mb-8" />
            <p className="text-stone-dark/75 text-lg leading-relaxed mb-8 font-light">
              {bespokeRedPandaExpedition.body}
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
            <a
              href="/red-panda-expedition"
              className="inline-flex items-center gap-2 px-7 py-3 bg-forest-700 hover:bg-forest-800 text-white text-sm font-medium rounded-sm transition-all duration-300 hover:shadow-lg group"
            >
              Explore the Expedition
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <p className="mt-8 text-xs text-stone-dark/30 font-light uppercase tracking-widest leading-relaxed">
              {bespokeRedPandaExpedition.note}
            </p>
          </div>

          {/* Image side */}
          <div
            ref={imgRef}
            className={`lg:order-1 relative transition-all duration-1000 ${
              imgInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
              <img
                src={PLACEHOLDER_IMAGES.redPandaExpedition}
                alt="Bespoke red panda expedition at Red Panda Outpost"
                loading="lazy"
                className="w-full h-[560px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-rust-500/20 rounded-sm hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
