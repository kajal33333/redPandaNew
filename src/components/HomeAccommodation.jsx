import React from "react";
import { ArrowRight } from "lucide-react";
import RidgeExperiences from "./RidgeExperiences";

export default function Accommodation() {
  return (
    <section
      id="accommodation"
      className="relative overflow-hidden bg-gradient-to-b from-[#eef3e9] via-[#f8f7f0] to-[#f1eee4] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-rust-500 md:text-sm">
            Your Mountain Stay
          </p>

          <h2 className="mb-6 font-serif text-4xl font-medium leading-tight text-stone-dark md:text-5xl">
          Experience in Singalila
          </h2>

          <div className="mx-auto mb-6 h-px w-16 bg-rust-500" />

          <p className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
  With just <strong>six rooms, each with an attached bathroom, Red Panda Outpost</strong> is modest yet inviting. Its <strong>old wooden house</strong> is your base for <strong>lama chanting</strong>, <strong>birdwatching</strong> and trails near <strong>Singalila</strong>.
</p>
        </div>

        {/* Life on the Ridge (replaces 6 room cards) */}
        <RidgeExperiences embedded />

        {/* Accommodation & Food CTA */}
        <div className="mt-10 rounded-xl bg-[#203b2d] px-6 py-8 md:px-10 md:py-10">
          <p className="mb-3 text-xs font-semibold tracking-[3px] text-rust-500">
            STAY • SAVOUR • EXPERIENCE
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl leading-snug text-white md:text-3xl">
                Comfortable Stays &amp; Flavours of the Himalayas
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/75">
                Settle into our cosy mountain rooms and savour freshly prepared
                local meals. Experience the warmth, simplicity and hospitality
                of Red Panda Outpost.
              </p>
            </div>

            <a
              href="/accommodation"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-rust-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-rust-600"
            >
              Explore Our Experience
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
