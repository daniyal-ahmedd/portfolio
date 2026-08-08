import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, Download, MapPin } from 'lucide-react';
import { Bio } from '../types/portfolio';

interface HeroProps {
  bio: Bio;
}

export const Hero: React.FC<HeroProps> = ({ bio }) => {
  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Github':
        return <Github className="w-5 h-5" />;
      case 'Linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'Mail':
        return <Mail className="w-5 h-5" />;
      default:
        return <Mail className="w-5 h-5" />;
    }
  };

  return (
    <section id="hero" className="py-20 md:py-32 flex flex-col justify-center min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Availability Badge & Location */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {bio.availableForWork && (
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for opportunities</span>
            </div>
          )}

          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <MapPin className="w-3.5 h-3.5" />
            <span>{bio.location}</span>
          </div>
        </div>

        {/* Main Title & Headline */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Hi, I'm <span className="text-sky-600 dark:text-sky-400">{bio.name}</span>
          </h1>
          <p className="text-2xl sm:text-3xl font-semibold text-neutral-700 dark:text-neutral-300">
            {bio.title}
          </p>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
            {bio.headline}
          </p>
        </div>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium text-white bg-neutral-900 hover:bg-neutral-800 dark:bg-sky-500 dark:text-neutral-950 dark:hover:bg-sky-400 transition-all transform hover:-translate-y-0.5 shadow-md"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium text-neutral-800 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border border-neutral-300 dark:border-neutral-800 transition-all"
          >
            <span>Contact Me</span>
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
              <span>Resume</span>
            </a>
          )}
        </div>

        {/* Social Icons */}
        <div className="mt-12 flex items-center space-x-4">
          <span className="text-xs uppercase tracking-wider font-semibold text-neutral-400 dark:text-neutral-500">Connect:</span>
          {bio.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.platform}
              className="p-2.5 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800 transition-all"
            >
              {renderSocialIcon(social.iconName)}
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
