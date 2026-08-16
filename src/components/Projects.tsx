import React, { useState, useEffect } from 'react';
import { 
  ExternalLink, 
  Github, 
  Layers, 
  Star, 
  Cpu, 
  BarChart3, 
  Code2, 
  Check, 
  Copy, 
  Workflow 
} from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectsProps {
  projects: Project[];
}

type ProjectTab = 'overview' | 'architecture' | 'benchmarks' | 'code';

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTabs, setActiveTabs] = useState<Record<string, ProjectTab>>({});
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const categories = ['All', 'Quant', 'AI/ML', 'Web', 'Mobile', 'Tools'];

  useEffect(() => {
    const handleSelectProject = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const targetProjectId = customEvent.detail;
      if (targetProjectId) {
        const targetProject = projects.find(p => p.id === targetProjectId);
        if (targetProject && selectedCategory !== 'All' && targetProject.category !== selectedCategory) {
          setSelectedCategory('All');
        }
      }
    };

    window.addEventListener('select-project', handleSelectProject);
    return () => {
      window.removeEventListener('select-project', handleSelectProject);
    };
  }, [projects, selectedCategory]);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const getActiveTab = (projectId: string): ProjectTab => {
    return activeTabs[projectId] || 'overview';
  };

  const setProjectTab = (projectId: string, tab: ProjectTab) => {
    setActiveTabs(prev => ({ ...prev, [projectId]: tab }));
  };

  const handleCopyCode = async (projectId: string, code: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedCodeId(projectId);
      setTimeout(() => setCopiedCodeId(null), 2500);
    } catch (err) {
      console.warn('Failed to copy snippet:', err);
    }
  };

  return (
    <section id="projects" className="py-20 border-t border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100/40 dark:bg-neutral-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-sky-600 dark:text-sky-400 text-xs font-mono font-bold tracking-wider uppercase mb-2">
              <Workflow className="w-4 h-4" />
              <span>PROJECT INSPECTOR // ARCHITECTURE & BENCHMARKS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
              Featured Systems & Engineering Projects
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-neutral-900 text-white dark:bg-sky-500 dark:text-neutral-950 shadow-md'
                    : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid (Inspector Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const currentTab = getActiveTab(project.id);

            return (
              <div
                key={project.id}
                id={project.id}
                className="bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-sky-500/50 dark:hover:border-sky-500/50 group"
              >
                <div>
                  
                  {/* Top Bar: Category Pill, Featured Star, and Action Links */}
                  <div className="p-5 border-b border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-neutral-200/80 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center text-amber-500 text-xs font-medium px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                          <Star className="w-3 h-3 fill-amber-500 mr-1" />
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code repository for ${project.title}`}
                          className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                          title="GitHub Repository"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View live deployment for ${project.title}`}
                          className="p-1.5 rounded-lg text-neutral-500 hover:text-sky-500 dark:text-neutral-400 dark:hover:text-sky-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Project Title */}
                  <div className="px-5 pt-5 pb-3">
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* 🎛️ Project Inspector Mini-Tabs Navigation */}
                  <div className="px-5 border-b border-neutral-100 dark:border-neutral-800/80">
                    <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto pb-2 scrollbar-none">
                      <button
                        onClick={() => setProjectTab(project.id, 'overview')}
                        className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${
                          currentTab === 'overview'
                            ? 'bg-neutral-900 text-white dark:bg-neutral-800 dark:text-sky-400 shadow-sm'
                            : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Overview</span>
                      </button>

                      {project.architectureSteps && (
                        <button
                          onClick={() => setProjectTab(project.id, 'architecture')}
                          className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${
                            currentTab === 'architecture'
                              ? 'bg-neutral-900 text-white dark:bg-neutral-800 dark:text-sky-400 shadow-sm'
                              : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                          }`}
                        >
                          <Cpu className="w-3.5 h-3.5" />
                          <span>Architecture</span>
                        </button>
                      )}

                      {project.benchmarks && (
                        <button
                          onClick={() => setProjectTab(project.id, 'benchmarks')}
                          className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${
                            currentTab === 'benchmarks'
                              ? 'bg-neutral-900 text-white dark:bg-neutral-800 dark:text-sky-400 shadow-sm'
                              : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                          }`}
                        >
                          <BarChart3 className="w-3.5 h-3.5" />
                          <span>Benchmarks</span>
                        </button>
                      )}

                      {project.codeSnippet && (
                        <button
                          onClick={() => setProjectTab(project.id, 'code')}
                          className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${
                            currentTab === 'code'
                              ? 'bg-neutral-900 text-white dark:bg-neutral-800 dark:text-sky-400 shadow-sm'
                              : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                          }`}
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>Code Snippet</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 📑 Tab Content Panels */}
                  <div className="p-5 min-h-[160px]">
                    
                    {/* TAB 1: OVERVIEW */}
                    {currentTab === 'overview' && (
                      <div className="space-y-4">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          {project.longDescription || project.description}
                        </p>
                      </div>
                    )}

                    {/* TAB 2: ARCHITECTURE FLOW */}
                    {currentTab === 'architecture' && project.architectureSteps && (
                      <div className="space-y-2.5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                          EXECUTION PIPELINE:
                        </span>
                        <div className="space-y-2">
                          {project.architectureSteps.map((step, idx) => (
                            <div key={idx} className="flex items-start space-x-2.5 p-2 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-800">
                              <span className="text-xs font-mono font-bold text-sky-500 mt-0.5">
                                0{idx + 1}.
                              </span>
                              <span className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                                {step}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* TAB 3: BENCHMARKS & METRICS */}
                    {currentTab === 'benchmarks' && project.benchmarks && (
                      <div className="space-y-3">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                          PERFORMANCE METRICS & BENCHMARKS:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {project.benchmarks.map((bench, idx) => (
                            <div key={idx} className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800">
                              <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 block uppercase">
                                {bench.label}
                              </span>
                              <div className="text-lg font-mono font-bold text-sky-600 dark:text-sky-400 my-0.5">
                                {bench.value}
                              </div>
                              {bench.detail && (
                                <span className="text-[10px] text-neutral-500 dark:text-neutral-400 block">
                                  {bench.detail}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* TAB 4: CODE SNIPPET */}
                    {currentTab === 'code' && project.codeSnippet && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between bg-neutral-900 text-neutral-300 px-3 py-1.5 rounded-t-lg text-xs font-mono">
                          <span>{project.codeSnippet.filename}</span>
                          <button
                            onClick={() => handleCopyCode(project.id, project.codeSnippet!.code)}
                            className="inline-flex items-center space-x-1 hover:text-white transition-colors"
                          >
                            {copiedCodeId === project.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-[10px] text-emerald-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span className="text-[10px]">Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-3 bg-neutral-900 text-neutral-200 rounded-b-lg text-xs font-mono overflow-x-auto max-h-48 border border-neutral-800">
                          <code>{project.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}

                  </div>
                </div>

                {/* Card Footer: Tech Stack Badges */}
                <div className="p-5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/40 dark:bg-neutral-900/20">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium font-mono px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/80 dark:border-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-neutral-500 dark:text-neutral-400 font-mono">
            No projects matching category: {selectedCategory}
          </div>
        )}

      </div>
    </section>
  );
};
