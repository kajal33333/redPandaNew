import { useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { faqs } from '@/data/home-content';

// TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET: FAQ copy is dummy content.

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id={faqs.id} className="py-24 md:py-32 bg-stone-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            {faqs.eyebrow}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
            {faqs.title}
          </h2>
          <div className="w-16 h-px bg-rust-400 mx-auto" />
        </div>

        <div className="space-y-3 max-w-7xl mx-auto">
          {faqs.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.q}
                className={`overflow-hidden border transition-all duration-500 ${
                  isOpen
                    ? 'border-[#c9ad96] bg-[#f8f5ee] shadow-sm'
                    : 'border-[#d8d0c4] bg-[#f4f0e8] hover:border-[#b98b70]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 px-5 py-6 text-left md:px-7"
                >
                  <span className="font-serif text-xl text-[#a96343]">
                    {`0${index + 1}`}
                  </span>
                  <span className="flex-1 font-serif text-lg leading-snug text-[#292923]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-300 ${
                      isOpen
                        ? 'rotate-180 border-[#a96343] bg-[#a96343] text-white'
                        : 'border-[#d3c5b5] text-[#a96343]'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="ml-[3.7rem] border-t border-[#e1d8cb] px-5 pb-7 pt-5 md:ml-[4.4rem] md:px-7">
                      <div
                        className="faq-answer text-[13px] font-light leading-[1.75] text-[#626057] md:text-sm"
                        dangerouslySetInnerHTML={{ __html: item.a }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-12 text-xs text-stone-dark/30 font-light uppercase tracking-widest leading-relaxed text-center">
          {faqs.note}
        </p>
      </div>
    </section>
  );
}