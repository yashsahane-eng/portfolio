import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import gsap from 'gsap';
import './Projects.css';

const projects = [
  {
    title: 'Naik Foods',
    category: 'FREELANCE CLIENT PROJECT',
    description: 'A digital storefront celebrating the authentic taste and heritage of Kolhapur, independently designed, developed and deployed for a client.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Fuse.js'],
    liveDemo: 'https://naikfood-prototype.netlify.app/',
    github: 'https://github.com/yashsahane-eng/Naik-Foods',
    visual: 'naik-foods',
    featured: true,
    contribution: 'Independently handled UI/UX design, frontend development, application functionality and deployment.',
    preview: {
      topLeft: 'CONCEPTUAL PREVIEW',
      topRight: 'CLIENT PROJECT',
      category: 'FREELANCE E-COMMERCE DEVELOPMENT',
      title: 'Naik Foods',
      tech: 'React / TypeScript / Vite',
      bottomLeft: '#FREELANCE WORK',
      bottomRight: '01 / 2026',
    },
  },
  {
    title: 'Prompter',
    category: 'AI Prompt Optimization Extension',
    description: 'A Chrome/Brave extension that transforms rough prompts into structured development-ready prompts inside ChatGPT, including prompt scoring, rewriting, inline UI injection and AI-assisted prompt enhancement.',
    tech: ['JavaScript', 'Manifest V3', 'React', 'Vite'],
    liveDemo: 'https://prompter-extension.vercel.app/',
    visual: 'prompter',
  },
  {
    title: 'WellNest',
    category: 'Healthcare Management',
    description: 'A Hospital Management System enabling doctors to manage patients, appointments, and prescriptions through a secure digital platform.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Recharts'],
    liveDemo: 'https://purushottamnardewad.com/wellnest/login',
    github: 'https://github.com/Purushottamnardewad/WellNest',
    visual: 'wellnest',
  },
  {
    title: 'Digital Garage System',
    category: 'Full-Stack Management',
    description: 'Developed a complete garage management platform that eliminated paper-based processes and improved efficiency by 35%.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Firebase'],
    liveDemo: 'https://sscarexpert.co.in/',
    visual: 'garage',
  },
  {
    title: 'AI Prompt Library',
    category: 'Prompt Management Platform',
    description: 'A full-stack AI Prompt Management application built with React, TypeScript, Express, and MongoDB. Enables users to create, manage, organize, and reuse prompts with search, filtering, favorites, pinning, duplication, import/export, and a clean dashboard.',
    tech: ['React', 'TypeScript', 'Express', 'MongoDB'],
    liveDemo: 'https://ai-prompt-library-gold.vercel.app/',
    visual: 'prompt-library',
  },
  {
    title: 'Real-Time Poll Rooms',
    category: 'Secured Polling Platform',
    description: 'Developed a responsive React interface with multi-option polls, shareable links/QR access, and instant event-driven synchronization across connected clients using Socket.IO.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    liveDemo: 'https://live-vote-poll.vercel.app/',
    visual: 'poll-rooms',
  },
  {
    title: 'GitaFy',
    category: 'AI-Powered Wisdom Giver',
    description: 'An AI-powered MERN application using Google Gemini API for emotion analysis and personalized Bhagavad Gita responses.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Gemini API'],
    github: 'https://github.com/yashsahane-eng/Gita-Fy',
    visual: 'gitafy',
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const panelRefs = useRef([]);
  const [currentProject, setCurrentProject] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const panels = panelRefs.current.filter(Boolean);
    if (!section || !viewport || panels.length === 0) return undefined;

    const observers = [];
    const timelines = [];

    const updateCurrentProject = () => {
      const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
      const closestPanel = panels.reduce((closest, panel, index) => {
        const bounds = panel.getBoundingClientRect();
        const distance = Math.abs(bounds.left + bounds.width / 2 - viewportCenter);
        return distance < closest.distance ? { index, distance } : closest;
      }, { index: 0, distance: Infinity });

      setCurrentProject((current) => current === closestPanel.index ? current : closestPanel.index);
    };

    const handleViewportChange = updateCurrentProject;

    viewport.addEventListener('scroll', handleViewportChange, { passive: true });
    window.addEventListener('resize', handleViewportChange, { passive: true });
    updateCurrentProject();

    if (typeof IntersectionObserver !== 'undefined') {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const intro = section.querySelector('.projects-intro');
        const introObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const timeline = gsap.timeline();
            timeline
              .fromTo(entry.target.querySelector('.projects-eyebrow'), { y: 10, autoAlpha: 0 }, {
                y: 0,
                autoAlpha: 1,
                duration: 0.5,
                ease: 'power2.out',
              }, 0)
              .fromTo(entry.target.querySelector('.projects-heading'), { y: 18, autoAlpha: 0 }, {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                ease: 'power3.out',
              }, 0.05)
              .fromTo(entry.target.querySelector('.projects-description'), { y: 12, autoAlpha: 0 }, {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                ease: 'power2.out',
              }, 0.14);

            timelines.push(timeline);
            introObserver.unobserve(entry.target);
          });
        }, { threshold: 0.35 });

        const panelObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting || entry.intersectionRatio < 0.2) return;

            const panel = entry.target;
            const timeline = gsap.timeline();
            timeline
              .fromTo(panel.querySelectorAll('.project-copy > *'), { y: 16, autoAlpha: 0 }, {
                y: 0,
                autoAlpha: 1,
                duration: 0.5,
                stagger: 0.065,
                ease: 'power2.out',
              }, 0)
              .fromTo(panel.querySelector('.project-preview-frame'), {
                x: panel.classList.contains('project-panel--reverse') ? -14 : 14,
                scale: 0.98,
                autoAlpha: 0,
              }, {
                x: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.65,
                ease: 'power2.out',
              }, 0.08);

            timelines.push(timeline);
            panelObserver.unobserve(panel);
          });
        }, { root: viewport, threshold: 0.2 });

        observers.push(introObserver, panelObserver);
        if (intro) introObserver.observe(intro);
        panels.forEach((panel) => panelObserver.observe(panel));
      }
    }

    return () => {
      observers.forEach((observer) => observer.disconnect());
      viewport.removeEventListener('scroll', handleViewportChange);
      window.removeEventListener('resize', handleViewportChange);
      timelines.forEach((timeline) => timeline.revert());
    };
  }, []);

  const navigateToProject = (index) => {
    const targetIndex = Math.max(0, Math.min(index, projects.length - 1));
    const panel = panelRefs.current[targetIndex];
    if (!panel) return;

    setCurrentProject(targetIndex);
    panel.scrollIntoView({
      behavior: 'auto',
      block: 'nearest',
      inline: 'start',
    });
  };

  const handleGalleryKeyDown = (event) => {
    if (event.key === 'ArrowRight' && currentProject < projects.length - 1) {
      event.preventDefault();
      navigateToProject(currentProject + 1);
    }
    if (event.key === 'ArrowLeft' && currentProject > 0) {
      event.preventDefault();
      navigateToProject(currentProject - 1);
    }
  };

  const currentNumber = String(currentProject + 1).padStart(2, '0');
  const progress = ((currentProject + 1) / projects.length) * 100;

  return (
    <section
      id="projects"
      className="portfolio-section projects-section"
      aria-labelledby="projects-title"
      ref={sectionRef}
    >
      <div className="projects-container">
        <header className="projects-intro">
          <div className="projects-intro-copy">
            <p className="projects-eyebrow">SELECTED WORK <span>/</span> 2024—2026</p>
            <h2 className="projects-heading" id="projects-title">
              Projects<span>.</span>
            </h2>
            <p className="projects-description">
              A collection of applications and digital experiences I&apos;ve built.
            </p>
          </div>

          <div className="projects-controls" aria-label="Project navigation">
            <button
              className="projects-control-button"
              type="button"
              aria-label="Previous project"
              aria-controls="project-gallery"
              disabled={currentProject === 0}
              onClick={() => navigateToProject(currentProject - 1)}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <div className="projects-progress-wrap">
              <p className="projects-counter" aria-live="polite">
                <span>{currentNumber}</span> / {String(projects.length).padStart(2, '0')}
              </p>
              <div
                className="projects-progress"
                role="progressbar"
                aria-label="Project gallery progress"
                aria-valuemin={1}
                aria-valuemax={projects.length}
                aria-valuenow={currentProject + 1}
              >
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
            <button
              className="projects-control-button"
              type="button"
              aria-label="Next project"
              aria-controls="project-gallery"
              disabled={currentProject === projects.length - 1}
              onClick={() => navigateToProject(currentProject + 1)}
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </header>

        <div
          className="projects-viewport"
          id="project-gallery"
          ref={viewportRef}
          role="region"
          aria-label="Selected project gallery. Use the left and right arrow keys to navigate."
          tabIndex={0}
          onKeyDown={handleGalleryKeyDown}
        >
          <div className="projects-track">
            {projects.map((project, index) => {
              const number = String(index + 1).padStart(2, '0');
              const reverse = project.featured ? true : index % 2 === 1;

              return (
                <article
                  className={`project-panel${reverse ? ' project-panel--reverse' : ''}`}
                  id={`project-${number}`}
                  key={project.title}
                  data-project-index={index}
                  ref={(element) => { panelRefs.current[index] = element; }}
                  aria-labelledby={`project-title-${number}`}
                  aria-roledescription="project"
                >
                  <div className="project-panel-inner">
                    <div className="project-copy">
                      <p className="project-number">{number}<span> / {String(projects.length).padStart(2, '0')}</span></p>
                      <p className="project-category">{project.category}</p>
                      <h3 className="project-title" id={`project-title-${number}`}>{project.title}</h3>
                      <p className="project-description">{project.description}</p>

                      <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
                        {project.tech.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>

                      {project.contribution && (
                        <p className="project-contribution">{project.contribution}</p>
                      )}

                      <div className="project-links">
                        {project.liveDemo && (
                          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label={project.featured ? `Live Website for ${project.title}` : `Live demo for ${project.title}`}>
                            {project.featured ? 'Live Website' : 'Live Demo'} <ArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>
                            <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div
                      className={`project-preview-frame project-preview-frame--${project.visual}`}
                      role="img"
                      aria-label={`${project.title} conceptual preview, not an application screenshot`}
                    >
                      <div className={`project-preview-art project-preview-art--${project.visual}`}>
                        <div className="project-preview-topline">
                          <span>{project.preview?.topLeft || 'CONCEPTUAL PREVIEW'}</span>
                          <span>{project.preview?.topRight || 'NOT A SCREENSHOT'}</span>
                        </div>
                        <div className="project-preview-scene">
                          <span className="project-preview-category">{project.preview?.category || project.category}</span>
                          <span className="project-preview-name">{project.preview?.title || project.title}</span>
                          <span className="project-preview-tech">{project.preview?.tech || project.tech.slice(0, 3).join(' / ')}</span>
                          {!project.preview && <span className="project-preview-index">{number}</span>}
                        </div>
                        <div className="project-preview-bottomline">
                          <span>{project.preview?.bottomLeft || 'SELECTED WORK'}</span>
                          <span>{project.preview?.bottomRight || '2024—2026'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;