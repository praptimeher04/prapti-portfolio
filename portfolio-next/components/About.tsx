import SectionHeading from './SectionHeading';
import { PROFILE } from '@/data/portfolio-data';

const HIGHLIGHTS = [
  {
    label: 'Education Status',
    value: 'Bachelor of Engineering in Computer Engineering (Pursuing)',
    detail: 'Diploma Completed',
    badge: 'Academics',
  },
  {
    label: 'Engineering Focus',
    value: 'Web & Mobile Application Architecture',
    detail: 'Angular, Flutter, Java & Spring Boot',
    badge: 'Specialization',
  },
  {
    label: 'Practical Experience',
    value: '2 Completed Engineering Internships',
    detail: 'Web Design & App Development',
    badge: 'Industry',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100 text-gray-900">
      <div className="max-w-container mx-auto px-6 reveal">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
          {/* Left: Engineering Bio */}
          <div>
            <SectionHeading
              eyebrow="about_me"
              title="Engineering Background & Passion"
            />
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 font-medium">
              {PROFILE.tagline}
            </p>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              As a Computer Engineering student, I focus on building robust, scalable applications across frontend web frameworks and cross-platform mobile ecosystems. I thrive on translating real-world needs into clean code structures, utilizing technologies like Angular, Flutter, Java, and Spring Boot.
            </p>
          </div>

          {/* Right: Highlight cards */}
          <div className="grid gap-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="card-clean p-5 rounded-2xl border border-gray-200 flex flex-col gap-1.5 bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-gray-500 uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="font-mono text-[0.7rem] px-2.5 py-0.5 rounded-full bg-[#e6f4ea] text-[#0f9f6e] font-bold">
                    {item.badge}
                  </span>
                </div>
                <p className="font-semibold text-gray-950 text-base m-0">
                  {item.value}
                </p>
                <p className="text-gray-500 text-xs font-mono m-0">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
