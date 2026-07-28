import { projects } from '../../../data/projectsData';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  // Itt ki kell bontanunk a Promise-t, mielőtt használjuk a slug-ot
  const resolvedParams = await params;
  const project = projects.find((p) => p.id === resolvedParams.slug);

  // Ha nem létezik ilyen projekt az adatbázisban, 404-es hiba
  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-20 px-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Vissza gomb */}
        <Link 
          href="/" 
          className="inline-flex items-center text-sm text-blue-400 hover:text-blue-300 mb-8 transition-colors"
        >
          ← Back to Portfolio
        </Link>

        {/* Projekt Fejléc */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          {project.title}
        </h1>
        
        <p className="text-lg text-slate-400 mb-8 leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Címkék */}
        <div className="flex flex-wrap gap-2 mb-10 pb-8 border-b border-slate-900">
          {project.tags.map((tag, index) => (
            <span 
              key={index}
              className="bg-blue-500/10 text-blue-400 text-xs px-3 py-1.5 rounded-md font-medium border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Részletes leírás */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4">Project Overview</h2>
          <p className="text-slate-300 leading-relaxed text-base whitespace-pre-line">
            {project.fullDescription}
          </p>
        </section>

        {/* Gombok (GitHub / Live Demo) */}
        <div className="flex gap-4 pt-6 border-t border-slate-900">
          {project.githubUrl ? (
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm border border-slate-700"
            >
              View on GitHub ↗
            </a>
          ) : (
            <span className="text-sm text-slate-500 italic flex items-center">
              Source code available upon request
            </span>
          )}

          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm shadow-lg shadow-blue-600/20"
            >
              Live Demo ↗
            </a>
          )}
        </div>

      </div>
    </main>
  );
}