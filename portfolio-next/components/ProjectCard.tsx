import Icon from './Icon';
import type { ProjectItem } from '@/types/portfolio';

export default function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="card-clean p-6 rounded-2xl border border-gray-200 flex flex-col justify-between gap-4 bg-white hover:border-[#0f9f6e] transition-all h-full">
      <div>
        {/* Top title & code icon */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-[#e6f4ea] text-[#0f9f6e] flex items-center justify-center font-mono text-xs font-extrabold flex-none">
            &lt;/&gt;
          </div>
          <h3 className="text-lg font-bold text-gray-950 m-0 leading-snug">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed m-0 mb-4">
          {project.description}
        </p>

        {/* Technologies */}
        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="font-mono text-[0.72rem] bg-[#e6f4ea] text-[#0f9f6e] font-semibold px-2.5 py-0.5 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Links */}
      <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-dark text-xs px-3.5 py-1.5 inline-flex items-center gap-1.5"
          >
            <Icon name="github" size={13} /> Repository
          </a>
        ) : (
          <span className="btn-outline-dark text-xs px-3.5 py-1.5 inline-flex items-center gap-1.5 opacity-40 cursor-not-allowed">
            <Icon name="github" size={13} /> GitHub Soon
          </span>
        )}

        {project.liveDemoUrl ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand-primary text-xs px-3.5 py-1.5 inline-flex items-center gap-1.5"
          >
            Live Demo <Icon name="external" size={12} />
          </a>
        ) : (
          <span className="btn-brand-primary text-xs px-3.5 py-1.5 inline-flex items-center gap-1.5 opacity-40 cursor-not-allowed">
            Demo Soon
          </span>
        )}
      </div>
    </article>
  );
}
