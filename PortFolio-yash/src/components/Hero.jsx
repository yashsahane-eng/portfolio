import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const portraitPath = '/Navbar.png';

const Hero = () => {
  const heroRef = useRef(null);
  const backgroundRef = useRef(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const background = backgroundRef.current;
    if (!hero || !background || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
      entrance
        .fromTo('.hero-kicker', { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 })
        .fromTo('.hero-title-line', { yPercent: 110, autoAlpha: 0 }, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.12,
        }, '-=0.2')
        .fromTo('.hero-role, .hero-description, .hero-availability, .hero-actions, .hero-footer', {
          y: 16,
          autoAlpha: 0,
        }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          stagger: 0.09,
        }, '-=0.3');

      gsap.fromTo(background, { autoAlpha: 0, scale: 1.025 }, {
        autoAlpha: 1,
        scale: 1,
        duration: 1.1,
        ease: 'power2.out',
      });

    }, hero);

    return () => context.revert();
  }, []);

  return (
    <section id="hero" className="editorial-hero" aria-labelledby="hero-title" ref={heroRef}>
      <div className="hero-image-layer" aria-hidden="true">
        {!portraitFailed && (
          <img
            className="hero-image"
            src={portraitPath}
            alt=""
            width="1280"
            height="800"
            fetchPriority="high"
            decoding="async"
            ref={backgroundRef}
            onError={() => setPortraitFailed(true)}
          />
        )}
        <div className="hero-image-shade" />
      </div>

      <div className="hero-container">
        <div className="hero-copy">
          <p className="hero-kicker">Full Stack Developer <span>·</span> India</p>

          <h1 className="hero-heading" id="hero-title">
            <span className="hero-title-mask"><span className="hero-title-line">Building digital</span></span>
            <span className="hero-title-mask"><span className="hero-title-line">experiences through</span></span>
            <span className="hero-title-mask hero-title-accent"><span className="hero-title-line">code &amp; creativity.</span></span>
          </h1>

          <p className="hero-role">Yash Sahane <span>/</span> Full Stack Developer</p>
          <p className="hero-description">
            I'm Yash Sahane, an Electronics and Telecommunication Engineering graduate passionate about building modern web applications and exploring AI-powered products.
          </p>

          <p className="hero-availability">
            <span className="hero-status-dot" aria-hidden="true" />
            Available for Full Stack Developer opportunities.
          </p>

          <div className="hero-actions">
            <a className="hero-button hero-button-primary" href="#projects">
              Explore My Work <ArrowRight aria-hidden="true" />
            </a>
            <a className="hero-button hero-button-secondary" href="#contact">
              Let's Connect <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="hero-footer">
            <div className="hero-social-links" aria-label="Social profiles">
              <a href="https://github.com/yashsahane-eng" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <Github aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/in/yash-sahane-5a6340219" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <Linkedin aria-hidden="true" />
              </a>
            </div>
            <a className="hero-scroll-link" href="#about">
              Scroll to explore <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {portraitFailed && (
        <div className="hero-image-fallback" aria-hidden="true">
          <span>Yash Sahane</span>
        </div>
      )}
    </section>
  );
};

export default Hero;