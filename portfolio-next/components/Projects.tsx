'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '@/data/portfolio-data';

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100 text-gray-900">
      <div className="max-w-container mx-auto px-6 reveal">
        {/* Header with Slider Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#0f9f6e] font-bold uppercase tracking-wider mb-2">
              <span>// featured_projects</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight">
              Software &amp; Mobile Applications
            </h2>
            <p className="mt-2 text-gray-600 text-base leading-relaxed max-w-xl">
              Key software projects demonstrating full-stack and mobile application engineering capabilities.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3 flex-none">
            <button
              onClick={prevSlide}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-gray-300 bg-white text-gray-950 flex items-center justify-center hover:bg-[#0f9f6e] hover:text-white hover:border-[#0f9f6e] transition-all shadow-sm font-bold"
            >
              &larr;
            </button>
            <span className="font-mono text-xs text-gray-500 font-bold px-1">
              {currentIndex + 1} / {PROJECTS.length}
            </span>
            <button
              onClick={nextSlide}
              aria-label="Next project"
              className="w-10 h-10 rounded-full border border-gray-300 bg-white text-gray-950 flex items-center justify-center hover:bg-[#0f9f6e] hover:text-white hover:border-[#0f9f6e] transition-all shadow-sm font-bold"
            >
              &rarr;
            </button>
          </div>
        </div>

        {/* Interactive Slider Container */}
        <div className="relative overflow-hidden pt-2 pb-4">
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.title}
                className={`transition-all duration-300 ${
                  idx === currentIndex ? 'scale-[1.02] ring-2 ring-[#0f9f6e] rounded-2xl' : 'opacity-90'
                }`}
                onClick={() => setCurrentIndex(idx)}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

          <div className="md:hidden">
            <ProjectCard project={PROJECTS[currentIndex]} />
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {PROJECTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === currentIndex ? 'w-8 bg-[#0f9f6e]' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
