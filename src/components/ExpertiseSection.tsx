import { BookOpenCheck, Code, HeartHandshake } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/profileData';

function GroupIcon({ id }: { id: SkillGroup['id'] }) {
  const cls = 'w-5 h-5 text-[#302B28]';
  if (id === 'technical') return <Code className={cls} strokeWidth={1.7} />;
  if (id === 'academic') return <BookOpenCheck className={cls} strokeWidth={1.7} />;
  return <HeartHandshake className={cls} strokeWidth={1.7} />;
}

export function ExpertiseSection() {
  const surfaceClasses: Record<SkillGroup['surface'], string> = {
    sage: 'bg-[#A5B49B]/45 border-[#A5B49B]/70',
    cream: 'bg-[#F8F3EC] border-[#302B28]/10',
    white: 'bg-[#FFFFFF] border-[#302B28]/12',
  };

  return (
    <section
      id="expertise"
      className="bg-[#FFFFFF] py-20 sm:py-24 border-y border-[#302B28]/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#9A553A] mb-2">
              03 · Expertise &amp; Skills
            </p>
            <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold leading-[1.15] text-[#302B28] [text-wrap:balance]">
              Balancing technical fluency with thoughtful pedagogy and mentorship.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] text-[#5C544E] leading-relaxed">
              An illustrative profile of programming languages, classroom practices, and
              student mentoring strengths cultivated across engineering cohorts.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.id}
              className={`rounded-2xl border p-7 flex flex-col justify-between ${surfaceClasses[group.surface]}`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#FFFFFF]/80 flex items-center justify-center border border-[#302B28]/8">
                    <GroupIcon id={group.id} />
                  </div>
                  <span className="font-display text-sm text-[#302B28]/70 tabular-nums">
                    {group.index}.
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#302B28] mb-2">
                  {group.title}
                </h3>
                <p className="text-sm text-[#302B28]/80 leading-relaxed mb-7">
                  {group.subtitle}
                </p>

                <ul className="divide-y divide-[#302B28]/12 border-t border-[#302B28]/12">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="py-3 text-[15px] font-medium text-[#302B28] flex items-center justify-between"
                    >
                      <span>{skill}</span>
                      <span aria-hidden="true" className="text-[#9A553A] text-xs">
                        —
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
