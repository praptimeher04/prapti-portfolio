import Icon from './Icon';
import { PROFILE } from '@/data/portfolio-data';

export default function Resume() {
  return (
    <section id="resume" className="py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100 text-gray-900">
      <div className="max-w-container mx-auto px-6 reveal">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#0f9f6e] font-bold uppercase tracking-wider mb-2">
            <span>// curriculum_vitae</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight">
            Resume &amp; Documentation
          </h2>
          <p className="mt-2 text-gray-600 text-base leading-relaxed max-w-xl">
            Access my full technical resume detailing coursework, project experience, and technical proficiencies.
          </p>
        </div>

        <div className="card-clean p-8 rounded-2xl border border-gray-200 flex flex-wrap items-center justify-between gap-6 bg-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#e6f4ea] text-[#0f9f6e] flex items-center justify-center flex-none">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-gray-950 m-0 mb-1">
                Prapti_Manoj_Meher_Resume.pdf
              </p>
              <p className="font-mono text-xs text-gray-500 m-0">
                Software Engineering Resume | Verified PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand-primary text-xs px-5 py-2.5 inline-flex items-center gap-2"
            >
              View Document <Icon name="external" size={14} />
            </a>
            <a
              href={PROFILE.resumePath}
              download
              className="btn-outline-dark text-xs px-5 py-2.5 inline-flex items-center gap-2"
            >
              Download PDF <Icon name="download" size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
