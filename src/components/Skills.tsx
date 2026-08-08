import React from 'react';
import { Cpu, CheckCircle2 } from 'lucide-react';
import { SkillCategory } from '../types/portfolio';

interface SkillsProps {
  skillCategories: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ skillCategories }) => {
  return (
    <section id="skills" className="py-20 border-t border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center space-x-2 text-sky-600 dark:text-sky-400 text-sm font-semibold tracking-wider uppercase">
            <Cpu className="w-4 h-4" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
            Skills & Competencies
          </h2>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white dark:bg-neutral-900/60 rounded-xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-4 border-b border-neutral-200 dark:border-neutral-800 pb-3">
                  {category.title}
                </h3>

                <ul className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800"
                    >
                      <div className="flex items-start space-x-2 flex-1 min-w-0">
                        <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 leading-snug break-words">
                          {skill.name}
                        </span>
                      </div>

                      {skill.level && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 flex-shrink-0 self-center">
                          {skill.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
