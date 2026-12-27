import { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Database,
  Globe,
  Layers,
  Network,
  Sparkles,
} from 'lucide-react';
import { TEACHING_SUBJECTS, type TeachingSubject } from '../data/profileData';
import { DetailModal } from './DetailModal';

function SubjectIcon({ name }: { name: TeachingSubject['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#9A553A]';
  switch (name) {
    case 'code':
      return <Code2 className={iconClass} strokeWidth={1.7} />;
    case 'network':
      return <Network className={iconClass} strokeWidth={1.7} />;
    case 'database':
      return <Database className={iconClass} strokeWidth={1.7} />;
    case 'globe':
      return <Globe className={iconClass} strokeWidth={1.7} />;
    case 'layers':
      return <Layers className={iconClass} strokeWidth={1.7} />;
    case 'sparkles':
      return <Sparkles className={iconClass} strokeWidth={1.7} />;
  }
}

export function TeachingSection() {
  const [selectedSubject, setSelectedSubject] = useState<TeachingSubject | null>(null);

  return (
    <section id="teaching" className="bg-[#F8F3EC] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9A553A] mb-2">
              02 · Teaching Experience
            </p>
            <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold leading-[1.15] text-[#302B28] [text-wrap:balance]">
              8+ Years of Undergraduate Computer Engineering Instruction
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#5C544E] max-w-sm leading-relaxed">
            Illustrative courses taught with an emphasis on lab practice, clear intuition,
            and structured problem-solving. Select any subject to view a sample syllabus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEACHING_SUBJECTS.map((subject) => (
            <button
              key={subject.id}
              type="button"
              onClick={() => setSelectedSubject(subject)}
              className="group text-left rounded-2xl bg-[#FFFFFF] border border-[#302B28]/10 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B86F52]/55 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#E9EEE5] flex items-center justify-center">
                    <SubjectIcon name={subject.iconName} />
                  </div>
                  <span className="font-display text-sm font-medium text-[#5C544E] tabular-nums">
                    {subject.index}.
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#302B28] group-hover:text-[#9A553A] transition-colors mb-2 leading-snug">
                  {subject.title}
                </h3>

                <p className="text-xs text-[#5C544E] mb-4">
                  {subject.semester} · {subject.focus}
                </p>

                <p className="text-sm sm:text-[15px] text-[#5C544E] leading-relaxed">
                  {subject.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#302B28]/8 flex items-center justify-between text-xs font-medium text-[#9A553A]">
                <span>View sample syllabus</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <DetailModal
        isOpen={Boolean(selectedSubject)}
        onClose={() => setSelectedSubject(null)}
        title={selectedSubject?.title ?? ''}
        kicker={
          selectedSubject
            ? `${selectedSubject.semester} · Illustrative Course Overview`
            : undefined
        }
      >
        {selectedSubject && (
          <div className="space-y-6">
            <p className="text-[15px] text-[#5C544E] leading-relaxed">
              {selectedSubject.description}
            </p>

            <div>
              <h4 className="font-display text-lg font-semibold text-[#302B28] mb-3">
                Core Topics Covered
              </h4>
              <ul className="divide-y divide-[#302B28]/8">
                {selectedSubject.topics.map((topic, idx) => (
                  <li
                    key={topic}
                    className="py-2.5 flex items-baseline gap-3 text-sm sm:text-[15px] text-[#302B28]"
                  >
                    <span className="text-xs font-medium text-[#9A553A] tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#E9EEE5]/80 p-5 border border-[#A5B49B]/40">
              <h4 className="text-sm font-semibold text-[#302B28] mb-1.5">
                Practical Studio Approach
              </h4>
              <p className="text-sm text-[#302B28]/85 leading-relaxed">
                {selectedSubject.labActivity}
              </p>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
