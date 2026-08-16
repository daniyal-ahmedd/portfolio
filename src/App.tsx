import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { SystemsPipelineHero } from './components/SystemsPipelineHero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar name={portfolioData.bio.name} />
        <main className="flex-grow">
          <SystemsPipelineHero 
            bio={portfolioData.bio} 
            pipelineModes={portfolioData.pipelineModes} 
          />
          <About 
            bio={portfolioData.bio} 
            experiences={portfolioData.experiences} 
            education={portfolioData.education}
          />
          <Projects 
            projects={portfolioData.projects} 
          />
          <Skills 
            skillCategories={portfolioData.skillCategories} 
          />
          <Contact 
            contact={portfolioData.contact} 
          />
        </main>
        <Footer name={portfolioData.bio.name} />
      </div>
    </ThemeProvider>
  );
};

export default App;
