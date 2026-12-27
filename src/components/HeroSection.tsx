import { ArrowDownRight, Mail } from 'lucide-react';
import { HERO_HIGHLIGHTS, IMAGES, type NavSectionId } from '../data/profileData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (id: NavSectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="bg-[#F8F3EC] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-sm font-medium text-[#9A553A] tracking-wide mb-5">
                Assistant Professor · Computer Engineering · Asterion Institute of Technology
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-semibold leading-[1.08] tracking-tight text-[#302B28] [text-wrap:balance] max-w-xl">
                Inspiring Minds. Building Skills. Shaping Futures.
              </h1>

              <div className="mt-7 max-w-xl space-y-4">
                <p className="text-lg sm:text-[1.15rem] font-medium text-[#302B28] leading-relaxed">
                  Ms. Kavya Nair — Educator, curriculum designer, and student mentor with
                  over 8 years of illustrative teaching experience in computer engineering.
                </p>
                <p className="text-[15px] sm:text-base text-[#5C544E] leading-[1.7] max-w-[60ch]">
                  My classroom philosophy centers on patience, clarity, and learning by
                  building. Whether tracing a first C loop or structuring a final-year web
                  project, students thrive when technical rigor meets warm, approachable
                  mentorship.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9A553A] text-[#FFFFFF] text-sm font-medium hover:bg-[#302B28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore My Profile</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#302B28]/25 bg-[#FFFFFF]/70 text-[#302B28] text-sm font-medium hover:border-[#9A553A] hover:text-[#9A553A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Me</span>
                </button>
              </div>
            </div>

            <p className="mt-10 pt-5 border-t border-[#302B28]/10 text-xs sm:text-[13px] text-[#5C544E] leading-relaxed max-w-lg">
              Illustrative faculty profile created as a fictional academic portfolio. All
              qualifications, institutional roles, and project examples are presented for
              educational demonstration.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:h-full flex flex-col">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -right-3 top-6 left-6 rounded-2xl bg-[#A5B49B]/55"
              />
              <figure className="relative flex-1 flex flex-col rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#302B28]/10 shadow-sm">
                <div className="aspect-[3/4] lg:aspect-auto lg:flex-1 w-full overflow-hidden bg-[#E9EEE5]">
                  <SafeImage
                    src={IMAGES.portrait}
                    alt="Portrait of Ms. Kavya Nair, fictional Assistant Professor of Computer Engineering seated in her sunlit faculty office beside bookshelves and a laptop"
                    fallbackLabel="Ms. Kavya Nair"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#302B28]/8 flex items-center justify-between gap-4 text-xs text-[#5C544E]">
                  <span className="font-medium text-[#302B28]">Ms. Kavya Nair</span>
                  <span>Asterion Institute of Technology</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#302B28]/12 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#302B28] tabular-nums tracking-tight">
                {item.value}
              </p>
              <p className="text-xs sm:text-[13px] text-[#5C544E] leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
