import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Cloud,
  Code2,
  Database,
  PanelsTopLeft,
  Sparkles,
  Terminal,
} from 'lucide-react';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    number: '01',
    category: 'Full Stack Development',
    subtitle: 'Building for the web.',
    icon: Code2,
    variant: 'featured',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Firebase'],
  },
  {
    number: '02',
    category: 'Programming Languages',
    subtitle: 'The syntax behind each idea.',
    icon: Terminal,
    variant: 'languages',
    skills: ['JavaScript', 'Python', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    number: '03',
    category: 'Frontend Development',
    subtitle: 'Interfaces across screens.',
    icon: PanelsTopLeft,
    variant: 'frontend',
    skills: ['React.js', 'React Native', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    number: '04',
    category: 'Backend & Databases',
    subtitle: 'Services, data and live connections.',
    icon: Database,
    variant: 'backend',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Socket.IO'],
  },
  {
    number: '05',
    category: 'Cloud & DevOps',
    subtitle: 'Tools for building and shipping.',
    icon: Cloud,
    variant: 'cloud',
    skills: ['AWS (EC2/S3)', 'Docker', 'Git', 'GitHub', 'Vercel'],
  },
  {
    number: '06',
    category: 'AI & Generative AI',
    subtitle: 'Generative tools and prompt work.',
    icon: Sparkles,
    variant: 'ai',
    skills: ['Google Gemini API', 'Generative AI', 'Prompt Optimization'],
  },
];

const credentials = [
  {
    number: '01',
    title: 'Oracle Cloud Generative AI Professional',
    sourceNote: 'Resume wording: “Oracle Gen-AI Professional.” Confirm the official title.',
  },
  {
    number: '02',
    title: 'AWS Cloud Practitioner Essentials',
    sourceNote: 'Resume wording: “AWS Cloud Practitioner.” Confirm the official title.',
  },
  {
    number: '03',
    title: 'Generative AI Professional (Certified)',
  },
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const context = gsap.context(() => {
      if (reducedMotion.matches) return;

      const intro = gsap.timeline({
        scrollTrigger: { trigger: '.skills-intro', start: 'top 84%', once: true },
      });
      intro
        .fromTo('.skills-eyebrow', { y: 10, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          ease: 'power2.out',
        })
        .fromTo('.skills-heading-word', { yPercent: 105, autoAlpha: 0 }, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
        }, 0.08)
        .fromTo('.skills-description', { y: 12, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          ease: 'power2.out',
        }, 0.2);

      section.querySelectorAll('.skill-card').forEach((card) => {
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        });
        reveal
          .fromTo(card, { y: 24, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            ease: 'power2.out',
          })
          .fromTo(card.querySelectorAll('.skill-chip'), { y: 8, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.38,
            stagger: 0.045,
            ease: 'power2.out',
          }, 0.16);
      });

      section.querySelectorAll('.credential-panel').forEach((panel) => {
        gsap.fromTo(panel, { x: -14, autoAlpha: 0 }, {
          x: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: panel, start: 'top 90%', once: true },
        });
      });
    }, section);

    const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cards = [...section.querySelectorAll('.skill-card')];
    const pointerHandlers = [];

    if (canTilt && !reducedMotion.matches) {
      cards.forEach((card) => {
        const handlePointerMove = (event) => {
          if (reducedMotion.matches || event.pointerType !== 'mouse') return;

          const bounds = card.getBoundingClientRect();
          const positionX = (event.clientX - bounds.left) / bounds.width;
          const positionY = (event.clientY - bounds.top) / bounds.height;
          const tiltX = (0.5 - positionY) * 2.4;
          const tiltY = (positionX - 0.5) * 2.8;

          card.style.setProperty('--pointer-x', `${positionX * 100}%`);
          card.style.setProperty('--pointer-y', `${positionY * 100}%`);
          card.style.setProperty('--tilt-x', `${tiltX}deg`);
          card.style.setProperty('--tilt-y', `${tiltY}deg`);
        };

        const handlePointerLeave = () => {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
          card.style.setProperty('--pointer-x', '50%');
          card.style.setProperty('--pointer-y', '50%');
        };

        card.addEventListener('pointermove', handlePointerMove);
        card.addEventListener('pointerleave', handlePointerLeave);
        pointerHandlers.push({ card, handlePointerMove, handlePointerLeave });
      });
    }

    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        context.revert();
        pointerHandlers.forEach(({ handlePointerLeave }) => handlePointerLeave());
      }
    };
    reducedMotion.addEventListener('change', handleMotionChange);

    return () => {
      reducedMotion.removeEventListener('change', handleMotionChange);
      pointerHandlers.forEach(({ card, handlePointerMove, handlePointerLeave }) => {
        card.removeEventListener('pointermove', handlePointerMove);
        card.removeEventListener('pointerleave', handlePointerLeave);
      });
      context.revert();
    };
  }, []);

  return (
    <>
      <section
        id="skills"
        className="portfolio-section skills-section"
        aria-labelledby="skills-title"
        ref={sectionRef}
      >
        <div className="skills-container">
          <header className="skills-intro">
            <p className="skills-eyebrow">MY TOOLKIT <span>/</span> TECHNICAL EXPERTISE</p>
            <h2 className="skills-heading" id="skills-title">
              <span className="skills-heading-mask"><span className="skills-heading-word">Technical</span></span>{' '}
              <span className="skills-heading-mask"><span className="skills-heading-word">Arsenal<span className="skills-heading-period">.</span></span></span>
            </h2>
            <p className="skills-description">
              The tools and technologies I use to turn ideas into digital products.
            </p>
          </header>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article
                  className={`skill-card skill-card--${group.variant}`}
                  key={group.number}
                  aria-labelledby={`skill-category-${group.number}`}
                >
                  <div className="skill-card-light" aria-hidden="true" />
                  <div className="skill-card-topline">
                    <span className="skill-card-number">{group.number} <span>/ 06</span></span>
                    <span className="skill-card-icon" aria-hidden="true"><Icon /></span>
                  </div>
                  <div className="skill-card-copy">
                    <h3 className="skill-card-title" id={`skill-category-${group.number}`}>{group.category}</h3>
                    <p className="skill-card-subtitle">{group.subtitle}</p>
                  </div>
                  <ul className="skill-chip-list" aria-label={`${group.category} technologies`}>
                    {group.skills.map((skill) => (
                      <li className="skill-chip" key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="credentials-section" aria-labelledby="credentials-title">
        <div className="credentials-container">
          <header className="credentials-heading-wrap">
            <p className="credentials-eyebrow"><Award aria-hidden="true" /> CREDENTIALS</p>
            <h2 className="credentials-heading" id="credentials-title">Certifications &amp; Credentials.</h2>
          </header>

          <ol className="credentials-list">
            {credentials.map((credential) => (
              <li className="credential-panel" key={credential.number}>
                <span className="credential-number">{credential.number}</span>
                <div className="credential-copy">
                  <h3>{credential.title}</h3>
                  {credential.sourceNote && <p>{credential.sourceNote}</p>}
                </div>
                <span className="credential-mark" aria-hidden="true"><Award /></span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
};

export default Skills;