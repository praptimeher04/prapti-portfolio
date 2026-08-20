import SectionHeading from './SectionHeading';
import { CERTIFICATIONS } from '@/data/portfolio-data';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-container mx-auto px-6 reveal">
        <SectionHeading eyebrow="verified_skills" title="Professional Certifications" />

        <div className="grid md:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="card-clean p-5 rounded-2xl border border-gray-200 flex items-start gap-3.5 group hover:border-[#0f9f6e] transition-colors bg-white"
            >
              <div className="w-8 h-8 rounded-xl bg-[#e6f4ea] text-[#0f9f6e] flex items-center justify-center font-bold text-sm flex-none">
                ✓
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-gray-950 m-0 mb-1 group-hover:text-[#0f9f6e] transition-colors leading-snug">
                  {cert.title}
                </h3>
                {(cert.issuer || cert.date) && (
                  <p className="font-mono text-xs text-gray-500 m-0">
                    {cert.issuer}
                    {cert.issuer && cert.date ? ' | ' : ''}
                    {cert.date}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
