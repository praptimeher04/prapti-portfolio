'use client';

import SectionHeading from './SectionHeading';
import Icon from './Icon';
import { PROFILE, SOCIAL_LINKS } from '@/data/portfolio-data';

export default function Contact() {
  const socialLinks = SOCIAL_LINKS.filter((link) => link.icon !== 'mail');

  return (
    <section id="contact" className="py-20 md:py-28 bg-white text-gray-900 border-b border-gray-100">
      <div className="max-w-container mx-auto px-6 reveal">
        <SectionHeading
          eyebrow="contact_communication"
          title="Get In Touch"
          lede="I'm open to software engineering opportunities, internships, and project collaborations."
          align="center"
        />

        <div className="max-w-xl mx-auto flex flex-col gap-4">
          {/* Main email card */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="card-clean p-6 rounded-2xl border border-gray-200 flex items-center justify-between group hover:border-[#0f9f6e] transition-all bg-white"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#e6f4ea] text-[#0f9f6e] flex items-center justify-center">
                <Icon name="mail" size={20} />
              </div>
              <div>
                <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-1">
                  Direct Email
                </p>
                <p className="font-mono text-sm md:text-base font-bold text-gray-950 group-hover:text-[#0f9f6e] transition-colors m-0">
                  {PROFILE.email}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#0f9f6e] font-bold">
              Send &rarr;
            </span>
          </a>

          {/* Social connections */}
          <div className="grid sm:grid-cols-2 gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-clean p-4 rounded-2xl border border-gray-200 flex items-center gap-3 group hover:border-[#0f9f6e] transition-colors bg-white"
              >
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-700 group-hover:bg-[#0f9f6e] group-hover:text-white transition-all">
                  <Icon name={link.icon === 'linkedin' ? 'linkedin' : 'github'} size={16} />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-gray-500">Platform</span>
                  <span className="font-bold text-sm text-gray-950 group-hover:text-[#0f9f6e] transition-colors">
                    {link.label}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
