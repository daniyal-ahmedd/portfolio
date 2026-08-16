import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  Server, 
  Brain, 
  Smartphone, 
  Activity, 
  Database, 
  Cpu, 
  Layers, 
  Cloud, 
  ArrowRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin,
  Play,
  Pause,
  ExternalLink
} from 'lucide-react';
import { Bio, PipelineMode } from '../types/portfolio';

interface SystemsPipelineHeroProps {
  bio: Bio;
  pipelineModes: PipelineMode[];
}

export const SystemsPipelineHero: React.FC<SystemsPipelineHeroProps> = ({ bio, pipelineModes }) => {
  const [activeModeIndex, setActiveModeIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const timerIntervalRef = useRef<number | null>(null);
  const durationMs = 6000;
  const updateIntervalMs = 50;

  const currentMode = pipelineModes[activeModeIndex];

  // Auto-cycling timer
  useEffect(() => {
    if (isPaused) {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      return;
    }

    const step = (updateIntervalMs / durationMs) * 100;

    timerIntervalRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveModeIndex((curr) => (curr + 1) % pipelineModes.length);
          return 0;
        }
        return prev + step;
      });
    }, updateIntervalMs);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isPaused, pipelineModes.length]);

  const handleTabClick = (index: number) => {
    setActiveModeIndex(index);
    setProgress(0);
  };

  const scrollToProject = (projectId?: string) => {
    if (!projectId) return;
    window.dispatchEvent(new CustomEvent('select-project', { detail: projectId }));
    setTimeout(() => {
      const element = document.getElementById(projectId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Add brief highlight animation
        element.classList.add('ring-2', 'ring-sky-500', 'ring-offset-2');
        setTimeout(() => {
          element.classList.remove('ring-2', 'ring-sky-500', 'ring-offset-2');
        }, 2000);
      } else {
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 50);
  };

  const renderIcon = (name: string, className = "w-5 h-5") => {
    switch (name) {
      case 'Zap': return <Zap className={className} />;
      case 'Server': return <Server className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'Smartphone': return <Smartphone className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Database': return <Database className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'Cloud': return <Cloud className={className} />;
      case 'Github': return <Github className={className} />;
      case 'Linkedin': return <Linkedin className={className} />;
      case 'Mail': return <Mail className={className} />;
      default: return <Zap className={className} />;
    }
  };

  const getThemeColors = (theme: 'emerald' | 'cyan' | 'purple' | 'amber') => {
    switch (theme) {
      case 'emerald':
        return {
          tabActive: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400',
          progress: 'bg-emerald-500',
          badge: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          nodeBorder: 'border-emerald-500/40 hover:border-emerald-400 bg-neutral-900/90 shadow-emerald-500/10',
          wire: '#10B981',
          accentText: 'text-emerald-400'
        };
      case 'cyan':
        return {
          tabActive: 'bg-sky-500/10 border-sky-500/40 text-sky-400',
          progress: 'bg-sky-500',
          badge: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
          nodeBorder: 'border-sky-500/40 hover:border-sky-400 bg-neutral-900/90 shadow-sky-500/10',
          wire: '#0284C7',
          accentText: 'text-sky-400'
        };
      case 'purple':
        return {
          tabActive: 'bg-purple-500/10 border-purple-500/40 text-purple-400',
          progress: 'bg-purple-500',
          badge: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
          nodeBorder: 'border-purple-500/40 hover:border-purple-400 bg-neutral-900/90 shadow-purple-500/10',
          wire: '#A855F7',
          accentText: 'text-purple-400'
        };
      case 'amber':
        return {
          tabActive: 'bg-amber-500/10 border-amber-500/40 text-amber-400',
          progress: 'bg-amber-500',
          badge: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
          nodeBorder: 'border-amber-500/40 hover:border-amber-400 bg-neutral-900/90 shadow-amber-500/10',
          wire: '#F59E0B',
          accentText: 'text-amber-400'
        };
      default:
        return {
          tabActive: 'bg-sky-500/10 border-sky-500/40 text-sky-400',
          progress: 'bg-sky-500',
          badge: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
          nodeBorder: 'border-sky-500/40 hover:border-sky-400 bg-neutral-900/90',
          wire: '#0284C7',
          accentText: 'text-sky-400'
        };
    }
  };

  const currentTheme = getThemeColors(currentMode.colorTheme);

  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      
      {/* Background Decorative Mesh Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.08),rgba(0,0,0,0))] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Top Header Row: Availability & Location */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            {bio.availableForWork && (
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Available for Opportunities & Quant Engineering</span>
              </div>
            )}

            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <MapPin className="w-3.5 h-3.5" />
              <span>{bio.location}</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center space-x-3 text-xs font-mono text-neutral-500 dark:text-neutral-400">
            <span>SYS_ARCH: MULTI_CORE v3.2</span>
            <span>•</span>
            <span className="text-emerald-500 font-semibold">ALL_ENGINES_ONLINE</span>
          </div>
        </div>

        {/* Hero Title & Description */}
        <div className="space-y-4 max-w-3xl mb-10">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Hi, I'm <span className="text-sky-600 dark:text-sky-400">{bio.name}</span>
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-neutral-700 dark:text-neutral-300 font-mono">
            {bio.title}
          </p>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {bio.headline}
          </p>
        </div>

        {/* 🎛️ MULTI-CORE SYSTEMS PIPELINE ENGINE */}
        <div 
          className="relative bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-2xl p-4 sm:p-6 transition-all duration-300"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Top Selector Tabs Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-neutral-200 dark:border-neutral-800/80">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                ARCHITECTURE MODE:
              </span>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="p-1 rounded text-neutral-400 hover:text-neutral-200 transition-colors"
                title={isPaused ? "Resume auto-cycle" : "Pause auto-cycle"}
              >
                {isPaused ? <Play className="w-3.5 h-3.5 text-amber-400" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Mode Switcher Buttons */}
            <div className="flex flex-wrap gap-2">
              {pipelineModes.map((mode, idx) => {
                const isActive = activeModeIndex === idx;
                return (
                  <button
                    key={mode.id}
                    onClick={() => handleTabClick(idx)}
                    className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? `${currentTheme.tabActive} border shadow-sm`
                        : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {renderIcon(mode.iconName, "w-3.5 h-3.5")}
                    <span>{mode.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Timer Progress Bar */}
          <div className="w-full bg-neutral-100 dark:bg-neutral-900 h-1 rounded-full mb-6 overflow-hidden">
            <div 
              className={`h-full transition-all duration-75 ease-linear ${currentTheme.progress}`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Pipeline Context Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 bg-neutral-50 dark:bg-neutral-900/50 p-3.5 rounded-xl border border-neutral-200/80 dark:border-neutral-800/80">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${currentTheme.badge}`}>
                  {currentMode.badge}
                </span>
                <span className="text-sm font-bold text-neutral-900 dark:text-white">
                  {currentMode.tagline}
                </span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                {currentMode.description}
              </p>
            </div>

            {/* Quick Telemetry Bar */}
            <div className="flex items-center space-x-4 text-xs font-mono pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-200 dark:border-neutral-800">
              <div>
                <span className="text-neutral-400 block text-[10px]">LATENCY</span>
                <span className="font-bold text-neutral-900 dark:text-white">{currentMode.telemetry.latency}</span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[10px]">EFFICIENCY</span>
                <span className={`font-bold ${currentTheme.accentText}`}>{currentMode.telemetry.efficiency}</span>
              </div>
            </div>
          </div>

          {/* ⚡ THE INTERACTIVE PIPELINE NODES & CIRCUITS */}
          <div className="relative py-4 px-2">
            
            {/* Desktop SVG Connecting Pulse Circuit Lines */}
            <div className="hidden md:block absolute top-1/2 left-8 right-8 -translate-y-1/2 pointer-events-none z-0">
              <svg className="w-full h-12 overflow-visible" preserveAspectRatio="none">
                <line 
                  x1="5%" 
                  y1="50%" 
                  x2="95%" 
                  y2="50%" 
                  stroke={currentTheme.wire} 
                  strokeWidth="2" 
                  strokeOpacity="0.4"
                />
                <line 
                  x1="5%" 
                  y1="50%" 
                  x2="95%" 
                  y2="50%" 
                  stroke={currentTheme.wire} 
                  strokeWidth="2.5" 
                  className="animate-signal-flow"
                />
              </svg>
            </div>

            {/* Node Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
              {currentMode.nodes.map((node, index) => (
                <button
                  key={node.id}
                  onClick={() => scrollToProject(node.targetProjectId)}
                  aria-label={`Inspect ${node.label} linked project`}
                  className={`text-left p-4 rounded-xl border transition-all duration-300 group cursor-pointer ${
                    currentTheme.nodeBorder
                  } bg-white dark:bg-neutral-900 shadow-lg hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 group-hover:text-white group-hover:bg-neutral-900 dark:group-hover:bg-sky-500 transition-colors">
                      {renderIcon(node.iconName, "w-4 h-4")}
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                      STEP 0{index + 1}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-neutral-900 dark:text-white mb-1 group-hover:text-sky-500 transition-colors">
                    {node.label}
                  </div>

                  {node.sublabel && (
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mb-3 line-clamp-1">
                      {node.sublabel}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                    <span className="text-neutral-400 flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                      {node.status}
                    </span>
                    <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                      {node.latency}
                    </span>
                  </div>

                  <div className="mt-2 text-[10px] text-sky-500 dark:text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                    <span>Inspect Linked Project</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800/80 flex flex-wrap items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-mono text-[11px]">
              💡 Tip: Click any pipeline node to inspect its linked engineering project & architecture below.
            </span>
            <span className="font-mono text-[11px] text-emerald-500 flex items-center">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5" />
              STATUS: {currentMode.telemetry.activeStatus}
            </span>
          </div>

        </div>

        {/* Action CTAs & Social Links */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium text-white bg-neutral-900 hover:bg-neutral-800 dark:bg-sky-500 dark:text-neutral-950 dark:hover:bg-sky-400 transition-all transform hover:-translate-y-0.5 shadow-md"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium text-neutral-800 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border border-neutral-300 dark:border-neutral-800 transition-all"
            >
              <span>Get In Touch</span>
            </a>

            {bio.resumeUrl && (
              <a
                href={bio.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Resume (PDF)</span>
              </a>
            )}
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-3">
            <span className="text-xs uppercase tracking-wider font-semibold font-mono text-neutral-400">CONNECT:</span>
            {bio.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.platform}
                className="p-2.5 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 transition-all"
              >
                {renderIcon(social.iconName, "w-4 h-4")}
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
