import { GraduationCap, BookMarked, Compass } from 'lucide-react';
import {
  CAREER_TIMELINE,
  ILLUSTRATIVE_PUBLICATIONS,
  QUALIFICATIONS,
  SPECIALIZATIONS,
} from '../data/profileData';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#FFFFFF] py-20 sm:py-24 border-y border-[#302B28]/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#9A553A] mb-2">01 · About Me</p>
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold leading-[1.15] text-[#302B28] [text-wrap:balance]">
                Warmth, rigor, and a practical love for computing education.
              </h2>
            </div>

            <p className="text-[15px] sm:text-base text-[#5C544E] leading-[1.75]">
              I am Ms. Kavya Nair, an illustrative Assistant Professor in the Department of
              Computer Engineering at Asterion Institute of Technology. Over the past eight
              years of this fictional academic profile, my work has centered on helping
              undergraduate learners build steady foundations in programming, data systems,
              modern web development, and introductory artificial intelligence.
            </p>

            <div className="rounded-2xl bg-[#F8F3EC] p-6 border border-[#302B28]/8">
              <div className="flex items-center gap-2.5 text-[#302B28] mb-3">
                <Compass className="w-4 h-4 text-[#B86F52]" strokeWidth={1.8} />
                <h3 className="font-display text-lg font-semibold">Teaching Philosophy</h3>
              </div>
              <p className="text-[15px] text-[#302B28]/90 leading-[1.7]">
                Students learn software engineering best when abstract ideas are grounded
                in small, meaningful creations. I encourage asking questions early,
                sketching logic before writing syntax, and treating every bug as a calm
                invitation to understand a system more deeply.
              </p>
            </div>

            <div className="pt-2">
              <h3 className="text-sm font-semibold text-[#302B28] mb-3">
                Professional Interests &amp; Specializations
              </h3>
              <ul className="grid grid-cols-1 gap-2.5">
                {SPECIALIZATIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-[15px] text-[#5C544E] border-b border-[#302B28]/8 pb-2"
                  >
                    <span className="text-[#B86F52] font-display text-sm shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-14">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#302B28]/12">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-5 h-5 text-[#B86F52]" strokeWidth={1.7} />
                  <h3 className="font-display text-2xl font-semibold text-[#302B28]">
                    Educational Qualifications
                  </h3>
                </div>
                <span className="text-xs text-[#5C544E] whitespace-nowrap">
                  Illustrative Details
                </span>
              </div>

              <div className="divide-y divide-[#302B28]/10">
                {QUALIFICATIONS.map((qual) => (
                  <div
                    key={qual.degree + qual.field}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-3">
                      <p className="text-sm font-medium text-[#9A553A] tabular-nums">
                        {qual.year}
                      </p>
                    </div>
                    <div className="sm:col-span-9 space-y-1.5">
                      <h4 className="font-display text-lg font-semibold text-[#302B28]">
                        {qual.degree} — {qual.field}
                      </h4>
                      <p className="text-sm font-medium text-[#302B28]/80">
                        {qual.institution}
                      </p>
                      <p className="text-sm text-[#5C544E] leading-relaxed">{qual.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#302B28]/12">
                <h3 className="font-display text-2xl font-semibold text-[#302B28]">
                  Career Journey Timeline
                </h3>
                <span className="text-xs text-[#5C544E] whitespace-nowrap">
                  Fictional History
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {CAREER_TIMELINE.map((entry, idx) => (
                  <article
                    key={entry.period + entry.role}
                    className={`rounded-2xl p-6 border border-[#302B28]/8 transition-colors ${
                      idx === 0 ? 'bg-[#E9EEE5]/75' : 'bg-[#F8F3EC]/65'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="font-display text-lg font-semibold text-[#302B28]">
                        {entry.role}
                      </h4>
                      <span className="text-xs font-medium text-[#9A553A] tabular-nums">
                        {entry.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#302B28]/80 mb-2">
                      {entry.institution}
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#5C544E] leading-relaxed">
                      {entry.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#302B28]/12">
                <div className="flex items-center gap-2.5">
                  <BookMarked className="w-5 h-5 text-[#B86F52]" strokeWidth={1.7} />
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#302B28]">
                    Selected Academic Notes
                  </h3>
                </div>
                <span className="text-xs text-[#5C544E] whitespace-nowrap">
                  Illustrative Papers
                </span>
              </div>

              <div className="divide-y divide-[#302B28]/10">
                {ILLUSTRATIVE_PUBLICATIONS.map((pub) => (
                  <div key={pub.title} className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <span className="text-sm font-medium text-[#9A553A] tabular-nums sm:w-14 shrink-0">
                      {pub.year}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-[15px] font-semibold text-[#302B28] leading-snug">
                        {pub.title}
                      </h4>
                      <p className="text-xs text-[#5C544E]">
                        {pub.venue} · {pub.note}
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
