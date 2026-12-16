import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Tech Stack', href: '#skills', id: 'skills' },
];

const resumePath = '/Resume May - Yash Sahane.pdf';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries.filter((entry) => entry.isIntersecting);
      if (visibleSections.length > 0) {
        const currentSection = visibleSections.sort(
          (first, second) => first.boundingClientRect.top - second.boundingClientRect.top,
        )[0];
        setActiveSection(currentSection.target.id);
      }
    }, { rootMargin: '-28% 0px -62% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className={`site-navbar${isScrolled ? ' is-scrolled' : ''}${isMenuOpen ? ' is-open' : ''}`}
      aria-label="Main navigation"
    >
      <div className="site-nav-shell">
        <a className="site-brand" href="#hero" aria-label="Yash Sahane, home" onClick={closeMenu}>
          <span className="site-brand-mark">YS.</span>
          <span className="site-brand-name">Yash Sahane</span>
        </a>

        <div className="site-nav-links" id="primary-navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="site-nav-link"
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {item.name}
            </a>
          ))}
          <a className="site-nav-resume site-nav-mobile-resume" href={resumePath} target="_blank" rel="noopener noreferrer">
            View CV <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="site-nav-actions">
          <a className="site-contact-link" href="#contact" onClick={closeMenu}>
            Contact <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="site-nav-resume site-nav-desktop-resume" href={resumePath} target="_blank" rel="noopener noreferrer">
            View CV <ArrowUpRight aria-hidden="true" />
          </a>
          <button
            className="site-menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;