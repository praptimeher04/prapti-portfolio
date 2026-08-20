import SectionHeading from './SectionHeading';
import { EXPERIENCE } from '@/data/portfolio-data';

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-container mx-auto px-6 reveal">
        <SectionHeading eyebrow="work_experience" title="Engineering Internships" />

        <div className="grid md:grid-cols-2 gap-6">
          {EXPERIENCE.map((item) => (
            <article
              key={item.title}
              className="card-clean p-6 rounded-2xl border border-gray-200 flex flex-col gap-3 bg-white"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-950 m-0">
                    {item.title}
                  </h3>
                  {item.company && (
                    <p className="font-mono text-xs text-[#0f9f6e] font-bold mt-1 mb-0">
                      {item.company}
                    </p>
                  )}
                </div>
                <span className="font-mono text-[0.7rem] uppercase px-3 py-1 rounded-full bg-[#e6f4ea] text-[#0f9f6e] font-bold">
                  {item.status}
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-gray-500">
                <span>⏱ Duration:</span>
                <span className="text-gray-800 font-semibold">{item.duration}</span>
              </div>

              {item.description && (
                <p className="text-gray-600 text-sm leading-relaxed m-0 pt-2 border-t border-gray-100">
                  {item.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
