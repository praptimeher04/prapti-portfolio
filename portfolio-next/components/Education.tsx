import SectionHeading from './SectionHeading';
import { EDUCATION } from '@/data/portfolio-data';

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100 text-gray-900">
      <div className="max-w-container mx-auto px-6 reveal">
        <SectionHeading eyebrow="education_history" title="Academic Milestones" />

        <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 pl-6 md:pl-8 space-y-8">
          {EDUCATION.map((item) => {
            const isPursuing = item.status === 'Pursuing';
            return (
              <div key={item.title} className="relative group">
                {/* Node point */}
                <span
                  className={`absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 bg-white transition-colors ${
                    isPursuing
                      ? 'border-[#0f9f6e] bg-[#0f9f6e] shadow-[0_0_10px_rgba(15,159,110,0.5)]'
                      : 'border-gray-400'
                  }`}
                />

                {/* Content card */}
                <div className="card-clean p-6 rounded-2xl border border-gray-200 flex flex-col gap-2 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-gray-950 m-0">
                      {item.title}
                    </h3>
                    <span
                      className={`font-mono text-[0.7rem] uppercase px-3 py-1 rounded-full ${
                        isPursuing
                          ? 'bg-[#e6f4ea] text-[#0f9f6e] font-bold border border-[#a7f3d0]'
                          : 'bg-gray-100 text-gray-700 font-semibold border border-gray-200'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  {(item.institution || item.years) && (
                    <p className="font-mono text-xs text-gray-600 m-0">
                      {item.institution || 'Computer Science & Engineering Department'}
                      {item.years ? ` | ${item.years}` : ''}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
