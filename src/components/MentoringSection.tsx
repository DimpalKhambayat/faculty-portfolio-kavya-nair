import { Quote } from 'lucide-react';
import { IMAGES, MENTORING_PILLARS } from '../data/profileData';
import { SafeImage } from './SafeImage';

export function MentoringSection() {
  return (
    <section
      id="mentoring"
      className="bg-[#E9EEE5] py-20 sm:py-24 border-y border-[#302B28]/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#9A553A]">
                05 · Student Mentoring
              </p>
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold leading-[1.15] text-[#302B28] [text-wrap:balance]">
                Steady guidance for curious minds finding their voice in engineering.
              </h2>
              <p className="text-[15px] sm:text-base text-[#302B28]/80 leading-[1.75] max-w-[58ch]">
                Good mentorship begins with listening. Beyond lectures and lab rubrics, I
                prioritize creating a respectful, approachable space where students can
                explore ideas, work through tough programming problems, and grow into
                thoughtful problem solvers.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#302B28]/10 bg-[#FFFFFF]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={IMAGES.mentoringDesk}
                  alt="Warm sunlit faculty mentoring desk with algorithm notebook sketches, laptop, hardcover computer science textbooks, and ceramic teacup"
                  fallbackLabel="Faculty Mentoring Desk"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-5 py-3.5 bg-[#FFFFFF] flex items-center justify-between gap-4 text-xs text-[#5C544E]">
                <span className="font-medium text-[#302B28]">Office Hours &amp; Project Reviews</span>
                <span>Illustrative Academic Setting</span>
              </div>
            </div>

            <figure className="rounded-2xl bg-[#A5B49B] p-7 sm:p-8 text-[#302B28]">
              <Quote className="w-6 h-6 text-[#302B28]/60 mb-4" strokeWidth={1.6} />
              <blockquote className="font-display text-xl sm:text-[1.45rem] font-medium leading-[1.42] tracking-tight text-[#302B28]">
                “Education is not merely learning how code runs today; it is cultivating
                the patience, curiosity, and confidence to solve tomorrow’s unfamiliar
                problems.”
              </blockquote>
              <figcaption className="mt-4 text-xs sm:text-[13px] font-medium text-[#302B28]/80">
                Ms. Kavya Nair · Illustrative Teaching Reflection
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#302B28]/10 p-7 sm:p-9">
              <div className="pb-5 border-b border-[#302B28]/10 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#302B28]">
                  How I Support Students
                </h3>
                <span className="text-xs text-[#5C544E] whitespace-nowrap">
                  Five Pillars
                </span>
              </div>

              <div className="divide-y divide-[#302B28]/10">
                {MENTORING_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-5 sm:py-6 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-display text-sm font-medium text-[#9A553A] tabular-nums">
                      {pillar.index}.
                    </span>
                    <div className="col-span-10 sm:col-span-11 space-y-1.5">
                      <h4 className="font-display text-lg font-semibold text-[#302B28]">
                        {pillar.title}
                      </h4>
                      <p className="text-sm sm:text-[15px] text-[#5C544E] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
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
