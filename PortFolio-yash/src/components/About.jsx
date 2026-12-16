import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const headingWords = 'Beyond the Code. Building Things That Matter.'.split(' ');
const technologies = ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Python', 'Generative AI'];
const highlights = [
  { value: 6, suffix: '+', label: 'Projects' },
  { value: 2, suffix: '', label: 'Internships' },
  { value: 100, suffix: '+', label: 'DSA Problems' },
];

const About = () => {
  const sectionRef = useRef(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let portraitFrame;
    let handlePortraitMove;
    let handlePortraitLeave;

    const context = gsap.context(() => {
      gsap.fromTo(
        '.about-heading-word',
        { yPercent: 110, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.055,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-heading', start: 'top 84%', once: true },
        },
      );

      gsap.fromTo(
        '.about-portrait-entry',
        { y: 28, autoAlpha: 0, scale: 0.975 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-portrait-entry', start: 'top 82%', once: true },
        },
      );

      portraitFrame = section.querySelector('.about-portrait-frame');
      const portraitImage = section.querySelector('.about-portrait-image');
      if (portraitImage) {
        handlePortraitMove = (event) => {
          const bounds = portraitFrame.getBoundingClientRect();
          const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
          const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

          gsap.to(portraitImage, {
            x: offsetX * 5,
            y: offsetY * 5,
            scale: 1.015,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: true,
          });
        };
        handlePortraitLeave = () => {
          gsap.to(portraitImage, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: 'power2.out',
            overwrite: true,
          });
        };
        portraitFrame.addEventListener('pointermove', handlePortraitMove);
        portraitFrame.addEventListener('pointerleave', handlePortraitLeave);
      }

      gsap.fromTo(
        '.about-copy-block',
        { y: 18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.about-copy', start: 'top 82%', once: true },
        },
      );

      section.querySelectorAll('[data-count]').forEach((element) => {
        const counter = { value: 0 };
        const target = Number(element.dataset.count);
        const suffix = element.dataset.suffix ?? '';

        gsap.to(counter, {
          value: target,
          duration: 1.25,
          ease: 'power2.out',
          snap: { value: 1 },
          onUpdate: () => {
            element.textContent = `${counter.value}${suffix}`;
          },
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });

      gsap.fromTo(
        '.about-tech-tag',
        { y: 12, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.about-tech-list', start: 'top 90%', once: true },
        },
      );
    }, section);

    return () => {
      if (portraitFrame && handlePortraitMove) {
        portraitFrame.removeEventListener('pointermove', handlePortraitMove);
      }
      if (portraitFrame && handlePortraitLeave) {
        portraitFrame.removeEventListener('pointerleave', handlePortraitLeave);
      }
      context.revert();
    };
  }, []);

  return (
    <section id="about" className="about-section" aria-labelledby="about-title" ref={sectionRef}>
      <div className="about-container">
        <div className="about-heading-wrap">
          <p className="about-eyebrow"><span /> A little about me</p>
          <h2 className="about-heading" id="about-title" aria-label="Beyond the Code. Building Things That Matter.">
            {headingWords.map((word, index) => (
              <span className="about-heading-mask" key={`${word}-${index}`} aria-hidden="true">
                <span className="about-heading-word">{word}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-portrait-column">
            <div className="about-portrait-entry">
              <div className="about-portrait-frame">
                <div className="about-portrait-parallax">
                  {!portraitFailed ? (
                    <img
                      className="about-portrait-image"
                      src="/yash-portrait.png"
                      alt="Portrait of Yash Sahane"
                      onError={() => setPortraitFailed(true)}
                    />
                  ) : (
                    <div className="about-portrait-fallback" role="img" aria-label="Portrait placeholder for Yash Sahane">
                      <span className="about-fallback-orbit about-fallback-orbit-one" />
                      <span className="about-fallback-orbit about-fallback-orbit-two" />
                      <span className="about-fallback-initials">YS</span>
                      <span className="about-fallback-caption">Yash Sahane</span>
                    </div>
                  )}
                </div>
                <span className="about-portrait-index">IND / 2026</span>
              </div>
              <div className="about-availability">
                <span className="about-availability-dot" />
                <span>Open to opportunities</span>
              </div>
            </div>
          </div>

          <div className="about-copy">
            <div className="about-copy-block about-identity">
              <div>
                <p className="about-name">Yash Sahane</p>
                <p className="about-role">Full Stack Developer</p>
              </div>
              <span className="about-role-mark" aria-hidden="true">YS / 01</span>
            </div>

            <div className="about-copy-block about-introduction">
              <p>I'm Yash Sahane, an Electronics and Telecommunication Engineering graduate with a strong interest in software engineering and building digital products.</p>
              <p>My journey into development started with curiosity about how technology works and gradually evolved into a passion for creating applications that solve real-world problems.</p>
              <p>I work primarily with React, Node.js, JavaScript, and MongoDB, building full-stack applications with a focus on clean architecture, practical functionality, and user experience.</p>
              <p>I've worked on projects ranging from management platforms and real-time applications to AI-powered products. Through internships and independent projects, I've gained hands-on experience turning ideas into working applications.</p>
              <p>I'm currently focused on growing as a Full Stack Developer, exploring Generative AI, and building products that combine useful technology with thoughtful design.</p>
            </div>

            <div className="about-copy-block about-highlights" aria-label="Career highlights">
              {highlights.map((highlight) => (
                <div className="about-highlight" key={highlight.label}>
                  <span className="about-highlight-value" data-count={highlight.value} data-suffix={highlight.suffix}>
                    {highlight.value}{highlight.suffix}
                  </span>
                  <span className="about-highlight-label">{highlight.label}</span>
                </div>
              ))}
            </div>

            <div className="about-copy-block about-details">
              <div className="about-detail">
                <GraduationCap aria-hidden="true" />
                <div>
                  <span className="about-detail-label">Education</span>
                  <span className="about-detail-value">B.E. Electronics and Telecommunication Engineering</span>
                </div>
              </div>
              <div className="about-detail">
                <MapPin aria-hidden="true" />
                <div>
                  <span className="about-detail-label">Based in</span>
                  <span className="about-detail-value">India</span>
                </div>
              </div>
              <div className="about-detail">
                <Sparkles aria-hidden="true" />
                <div>
                  <span className="about-detail-label">Exploring</span>
                  <span className="about-detail-value">Full Stack Development &amp; Generative AI</span>
                </div>
              </div>
            </div>

            <div className="about-copy-block about-tech-list" aria-label="Technologies">
              {technologies.map((technology) => (
                <span className="about-tech-tag" key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;