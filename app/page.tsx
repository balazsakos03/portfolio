import { projects } from '@/data/projectsData';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* Container */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        
        {/* Hero Szekció */}
        <section className="mb-20">
          <div className="inline-block mb-4 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-semibold tracking-wide uppercase">
            Software Developer & Engineer
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white">
            Hi, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Balázs Ákos</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-8">
            Welcome to my portfolio! Here you can explore my major university and research projects, ranging from deep learning pipelines and embedded systems to real-time software architectures.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://github.com/balazsakos03" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-lg transition-colors shadow-lg shadow-blue-600/20"
            >
              GitHub Profile
            </a>
          </div>
        </section>

        {/* Projektek Szekció */}
        <section>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Featured University Projects
            </h2>
            <span className="text-sm text-slate-500">{projects.length} Projects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard 
                key={project.id}
                id={project.id}
                title={project.title}
                shortDescription={project.shortDescription}
                tags={project.tags}
                githubUrl={project.githubUrl}
              />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} Balázs Ákos. Built with Next.js & Tailwind CSS.</p>
        </footer>

      </div>
    </main>
  );
}