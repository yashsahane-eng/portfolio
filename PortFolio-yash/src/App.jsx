import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact, { ContactFooter } from './components/Contact';
import ScrollReveal from './components/ScrollReveal';
import useLenis from './hooks/useLenis';
import './index.css';

function App() {
  useLenis();

  return (
    <div className="portfolio-shell min-h-screen text-white relative">
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <About />
        
        <ScrollReveal direction="up" delay={100}>
          <Experience />
        </ScrollReveal>
        
        <ScrollReveal direction="up" delay={100}>
          <Projects />
        </ScrollReveal>
        
        <ScrollReveal direction="up" delay={100}>
          <Skills />
        </ScrollReveal>
        
        <ScrollReveal direction="up" delay={100}>
          <Contact />
        </ScrollReveal>
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;