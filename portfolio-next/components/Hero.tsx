'use client';

import Image from 'next/image';
import Icon from './Icon';
import { PROFILE } from '@/data/portfolio-data';

export default function Hero() {
  return (
    <section id="home" className="relative pt-8 md:pt-14 pb-16 md:pb-24 bg-white overflow-hidden">
      <div className="max-w-container mx-auto px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        {/* Left Column: Headline & Action Buttons */}
        <div>
          {/* Eyebrow badge */}
          <p className="font-mono text-xs font-bold text-[#0f9f6e] uppercase tracking-widest mb-5 flex items-center gap-2">
            <span>PORTFOLIO</span>
            <span className="w-5 h-[1.5px] bg-[#0f9f6e] inline-block" />
            <span>2026</span>
          </p>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-950 leading-[1.08] mb-6">
            Hi, I&apos;m<br />
            <span className="text-[#0f9f6e]">Prapti Manoj</span><br />
            <span className="text-[#0f9f6e]">Meher</span><span className="text-gray-950">.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-600 text-lg md:text-xl font-normal mb-8">
            Computer Engineering Student <span className="text-gray-400">|</span> Developer
          </p>

          {/* Action CTAs Row */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <a
              href="#projects"
              className="btn-brand-primary text-sm font-semibold"
            >
              View My Projects <Icon name="arrow-right" size={16} />
            </a>
            <a
              href={PROFILE.resumePath}
              download
              className="btn-outline-dark text-sm font-semibold"
            >
              <Icon name="download" size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="btn-text-link text-sm font-semibold ml-1"
            >
              <Icon name="mail" size={16} /> Contact Me
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="flex items-center gap-2 text-gray-400 text-xs font-mono tracking-widest uppercase">
            <span>↓ SCROLL</span>
          </div>
        </div>

        {/* Right Column: Mint Frame Card with Photo & Focus Badge */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Mint pastel card backdrop */}
          <div className="relative w-full max-w-[460px] bg-[#e6f4ea] rounded-[36px] p-4 md:p-6 shadow-sm">
            {/* Photo Container */}
            <div className="relative w-full aspect-[4/5] rounded-[28px] overflow-hidden bg-gray-100 shadow-md">
              <Image
                src="/images/prapti.jpg"
                alt="Prapti Manoj Meher"
                fill
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Floating Badge Card on bottom left */}
            <div className="absolute bottom-8 left-8 bg-white py-3 px-5 rounded-2xl shadow-xl border border-gray-100 flex flex-col gap-0.5">
              <span className="font-mono text-[0.65rem] font-bold text-[#0f9f6e] uppercase tracking-wider">
                FOCUS
              </span>
              <span className="font-bold text-gray-950 text-sm">
                Web &amp; Mobile Apps
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
