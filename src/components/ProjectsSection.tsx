import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CONTRIBUTIONS,
  type ContributionItem,
  type ProjectCategory,
} from '../data/profileData';
import { DetailModal } from './DetailModal';
import { SafeImage } from './SafeImage';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Contributions' },
  { id: 'projects', label: 'Student Projects' },
  { id: 'workshops', label: 'Workshops & Events' },
  { id: 'activities', label: 'Learning Activities' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedItem, setSelectedItem] = useState<ContributionItem | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return CONTRIBUTIONS;
    return CONTRIBUTIONS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="bg-[#F8F3EC] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9A553A] mb-2">
              04 · Projects &amp; Academic Contributions
            </p>
            <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold leading-[1.15] text-[#302B28] [text-wrap:balance]">
              Illustrative student studios, workshops, and collaborative learning.
            </h2>
            <p className="mt-3 text-xs sm:text-[13px] text-[#5C544E]">
              All project showcases, workshops, and academic activities listed below are
              illustrative fictional examples created for this faculty portfolio.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter academic contributions"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FFFFFF] border border-[#302B28]/10 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#9A553A] text-[#FFFFFF]'
                      : 'text-[#302B28]/80 hover:text-[#302B28] hover:bg-[#F8F3EC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {visibleItems.map((item) => {
            const hasPhoto = Boolean(item.image);
            const spanClass =
              filter === 'all' && hasPhoto
                ? 'lg:col-span-6'
                : filter === 'all'
                  ? 'lg:col-span-6'
                  : 'lg:col-span-6';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className={`group text-left rounded-2xl bg-[#FFFFFF] border border-[#302B28]/10 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B86F52]/55 cursor-pointer ${spanClass}`}
              >
                {hasPhoto && item.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9EEE5] border-b border-[#302B28]/8">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <p className="text-xs text-[#5C544E]">
                        {item.categoryLabel} · {item.type}
                      </p>
                      <span className="font-display text-sm text-[#9A553A] tabular-nums shrink-0">
                        {item.index}.
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#302B28] group-hover:text-[#9A553A] transition-colors mb-2.5">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#5C544E] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#302B28]/8 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#5C544E] truncate">{item.tools}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9A553A] whitespace-nowrap shrink-0">
                      <span>Read details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <DetailModal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title ?? ''}
        kicker={
          selectedItem
            ? `${selectedItem.categoryLabel} · ${selectedItem.type}`
            : undefined
        }
      >
        {selectedItem && (
          <div className="space-y-6">
            {selectedItem.image && (
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#E9EEE5] border border-[#302B28]/10">
                <SafeImage
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt ?? selectedItem.title}
                  fallbackLabel={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className="text-[15px] text-[#302B28]/90 leading-[1.75]">
              {selectedItem.detail}
            </p>

            <div>
              <h4 className="font-display text-lg font-semibold text-[#302B28] mb-3">
                Illustrative Learning Outcomes
              </h4>
              <ul className="space-y-2.5">
                {selectedItem.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-baseline gap-3 text-sm sm:text-[15px] text-[#5C544E] leading-relaxed"
                  >
                    <span className="text-[#B86F52] shrink-0">·</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#302B28]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C544E]">
              <span>Focus Areas: {selectedItem.tools}</span>
              <span className="text-[#9A553A] font-medium">Fictional academic example</span>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
