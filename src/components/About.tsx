import React from 'react';
import { Briefcase, Calendar, MapPin, Sparkles, GraduationCap } from 'lucide-react';
import { Bio, Experience } from '../types/portfolio';

interface AboutProps {
  bio: Bio;
  experiences: Experience[];
}

export const About: React.FC<AboutProps> = ({ bio, experiences }) => {
  return (
    <section id="about" className="py-20 border-t border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center space-x-2 text-sky-600 dark:text-sky-400 text-sm font-semibold tracking-wider uppercase">
            <Sparkles className="w-4 h-4" />
            <span>Background & Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
            About & Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: About Paragraphs & Education */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white border-b border-neutral-200 dark:border-neutral-800 pb-3">
                Engineering Mindset
              </h3>
              <div className="space-y-4 text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm">
                {bio.aboutText.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Education Card */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white border-b border-neutral-200 dark:border-neutral-800 pb-3 flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-sky-500" />
                <span>Education</span>
              </h3>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                      BS in Computer Science (BSCS)
                    </h4>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 border border-sky-200/50 dark:border-sky-800/40">
                      GPA 3.5
                    </span>
                  </div>
                  <div className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                    Government College University (GCU), Lahore
                  </div>
                  <div className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
                    2021 – 2025
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                      Higher Secondary School Certificate
                    </h4>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40">
                      Grade A+
                    </span>
                  </div>
                  <div className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                    Crescent College, Lahore
                  </div>
                  <div className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
                    2019 – 2021
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Experience Timeline */}
          <div id="experience" className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white border-b border-neutral-200 dark:border-neutral-800 pb-3 flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-sky-500" />
              <span>Career History</span>
            </h3>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200 dark:before:bg-neutral-800">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline Dot */}
                  <span className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-neutral-950 bg-sky-500 group-hover:scale-125 transition-transform" />

                  <div className="bg-white dark:bg-neutral-900/60 p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
                        {exp.role}
                      </h4>
                      <div className="flex items-center space-x-1 text-xs font-medium text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 px-2.5 py-1 rounded-md border border-sky-200 dark:border-sky-800/50">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-3">
                      <span className="text-neutral-800 dark:text-neutral-200 font-semibold">{exp.company}</span>
                      <span>•</span>
                      <span className="inline-flex items-center"><MapPin className="w-3 h-3 mr-1" />{exp.location}</span>
                    </div>

                    <ul className="space-y-2 mb-4 text-sm text-neutral-600 dark:text-neutral-400">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-sky-500 mr-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skill Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
