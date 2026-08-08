import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 transition-colors duration-300">
        <Navbar name={portfolioData.bio.name} />
        <main className="flex-grow">
          <Hero bio={portfolioData.bio} />
          <About bio={portfolioData.bio} experiences={portfolioData.experiences} />
          <Projects projects={portfolioData.projects} />
          <Skills skillCategories={portfolioData.skillCategories} />
          <Contact contact={portfolioData.contact} />
        </main>
        <Footer name={portfolioData.bio.name} />
      </div>
    </ThemeProvider>
  );
};

export default App;
