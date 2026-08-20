interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lede?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, lede, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`inline-flex items-center gap-2 font-mono text-xs text-[#0f9f6e] font-bold uppercase tracking-wider mb-3 ${centered ? 'mx-auto' : ''}`}>
        <span>// {eyebrow}</span>
      </div>

      <h2 className={`text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight ${centered ? 'mx-auto' : ''}`}>
        {title}
      </h2>

      {lede && (
        <p className={`mt-3 text-gray-600 text-base leading-relaxed max-w-xl ${centered ? 'mx-auto' : ''}`}>
          {lede}
        </p>
      )}
    </div>
  );
}
