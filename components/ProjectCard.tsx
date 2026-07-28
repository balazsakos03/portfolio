import Link from 'next/link';

interface ProjectCardProps {
    id: string;
    title: string;
    shortDescription: string;
    tags: string[];
    githubUrl?: string;
}

export default function ProjectCard({ id, title, shortDescription, tags, githubUrl }: ProjectCardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5">
      <div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 text-sm mb-4 leading-relaxed">{shortDescription}</p>
        
        {/* Technológia badge-ek */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span 
              key={index}
              className="bg-blue-500/10 text-blue-400 text-xs px-2.5 py-1 rounded-md font-medium border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
        {githubUrl ? (
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
          >
            GitHub ↗
          </a>
        ) : (
          <span className="text-xs text-slate-500 italic">Source upon request</span>
        )}
      </div>
    </div>
  );
}