import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experienceHistory } from '../data/resumeData';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo('.experience-eyebrow', { y: 10, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.experience-eyebrow', start: 'top 88%', once: true },
      });

      gsap.fromTo('.experience-heading, .experience-description', { y: 18, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.experience-heading', start: 'top 86%', once: true },
      });

      section.querySelectorAll('.experience-entry').forEach((entry) => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: entry, start: 'top 82%', once: true },
        });

        timeline
          .fromTo(entry.querySelector('.experience-sequence'), { y: 16, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: 'power2.out',
          }, 0)
          .fromTo(entry.querySelector('.experience-role'), { y: 12, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: 'power2.out',
          }, 0.08)
          .fromTo(entry.querySelector('.experience-company'), { y: 10, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power2.out',
          }, 0.16)
          .fromTo(entry.querySelector('.experience-duration'), { y: 8, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power2.out',
          }, 0.16)
          .fromTo(entry.querySelectorAll('.experience-responsibility'), { y: 10, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
            stagger: 0.09,
            ease: 'power2.out',
          }, 0.24);

        const divider = entry.querySelector('.experience-divider');
        if (divider) {
          timeline.fromTo(divider, { scaleX: 0 }, {
            scaleX: 1,
            duration: 0.65,
            ease: 'power2.out',
            transformOrigin: 'left center',
          }, 0.28);
        }
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="experience"
      className="portfolio-section experience-section"
      aria-labelledby="experience-title"
      ref={sectionRef}
    >
      <div className="experience-container">
        <header className="experience-intro">
          <p className="experience-eyebrow">
            <span>CAREER JOURNEY</span>
            <span className="experience-eyebrow-slash" aria-hidden="true">/</span>
            <span>01</span>
          </p>
          <h2 className="experience-heading" id="experience-title">
            Experience<span aria-hidden="true" className="experience-heading-period">.</span>
          </h2>
          <p className="experience-description">
            A journey of learning, building and contributing to real-world digital products.
          </p>
        </header>

        <div className="experience-list">
          {experienceHistory.map((experience, index) => {
            const sequence = String(index + 1).padStart(2, '0');

            return (
              <article className="experience-entry" key={experience.company}>
                <div className="experience-entry-grid">
                  <p className="experience-sequence" aria-label={`Experience ${index + 1} of ${experienceHistory.length}`}>
                    <span>{sequence}</span>
                    <span className="experience-sequence-total" aria-hidden="true">/ 02</span>
                  </p>

                  <div className="experience-entry-content">
                    <header className="experience-entry-header">
                      <div className="experience-entry-identity">
                        <h3 className="experience-role">{experience.role}</h3>
                        <p className="experience-company">{experience.company}</p>
                      </div>
                      <p className="experience-duration">{experience.duration}</p>
                    </header>

                    <ul className="experience-responsibilities">
                      {experience.details.map((detail) => (
                        <li className="experience-responsibility" key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {index < experienceHistory.length - 1 && (
                  <div className="experience-divider" aria-hidden="true" />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;