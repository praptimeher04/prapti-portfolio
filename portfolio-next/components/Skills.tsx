import SectionHeading from './SectionHeading';
import { SKILLS } from '@/data/portfolio-data';

const groupedSkills = SKILLS.reduce<Record<string, typeof SKILLS>>((acc, skill) => {
  if (!acc[skill.category]) acc[skill.category] = [];
  acc[skill.category].push(skill);
  return acc;
}, {});

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-container mx-auto px-6 reveal">
        <SectionHeading
          eyebrow="technical_skills"
          title="Tools &amp; Technologies"
          lede="Core programming languages, frameworks and libraries used across my software development projects."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(groupedSkills).map(([category, skills]) => (
            <div
              key={category}
              className="card-clean p-6 rounded-2xl border border-gray-200 flex flex-col gap-4 bg-white"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="font-display font-bold text-gray-950 text-lg m-0">
                  {category}
                </h3>
                <span className="font-mono text-xs text-[#0f9f6e] bg-[#e6f4ea] px-2.5 py-0.5 rounded-full font-bold">
                  {skills.length} Stack{skills.length > 1 ? 's' : ''}
                </span>
              </div>

              {/* Skills list */}
              <div className="flex flex-col gap-2.5">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-[#0f9f6e] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#0f9f6e] font-bold">&gt;</span>
                      <span className="font-mono text-sm font-medium text-gray-900">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-[0.7rem] text-gray-400 uppercase">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
