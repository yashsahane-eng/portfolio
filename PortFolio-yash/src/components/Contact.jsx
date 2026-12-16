import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  LoaderCircle,
  Mail,
  Send,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resumeData } from '../data/resumeData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const githubUrl = 'https://github.com/yashsahane-eng';
const linkedInUrl = 'https://www.linkedin.com/in/yash-sahane-5a6340219';
const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const initialForm = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const sectionRef = useRef(null);
  const submissionLock = useRef(false);
  const copyTimer = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [formStatus, setFormStatus] = useState('idle');
  const [copyStatus, setCopyStatus] = useState('idle');
  const email = resumeData.email;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const context = gsap.context(() => {
      if (reducedMotion.matches) return;

      const entrance = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top 82%', once: true },
      });
      entrance
        .fromTo('.contact-eyebrow', { y: 10, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          ease: 'power2.out',
        })
        .fromTo('.contact-heading-line', { yPercent: 105, autoAlpha: 0 }, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
        }, 0.08)
        .fromTo('.contact-supporting, .contact-availability, .contact-email-actions, .contact-socials', {
          y: 14,
          autoAlpha: 0,
        }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
        }, 0.22)
        .fromTo('.contact-field, .contact-form-submit', { y: 12, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
        }, 0.3);
    }, section);

    const handleMotionChange = () => {
      if (reducedMotion.matches) context.revert();
    };
    reducedMotion.addEventListener('change', handleMotionChange);

    return () => {
      reducedMotion.removeEventListener('change', handleMotionChange);
      window.clearTimeout(copyTimer.current);
      context.revert();
    };
  }, []);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (formStatus !== 'idle') setFormStatus('idle');
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Enter your name.';
    if (!form.email.trim()) nextErrors.email = 'Enter your email address.';
    else if (!emailPattern.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (!form.subject.trim()) nextErrors.subject = 'Enter a subject.';
    if (!form.message.trim()) nextErrors.message = 'Write a message.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submissionLock.current || !validateForm()) return;

    if (!contactEndpoint) {
      setFormStatus('unconfigured');
      return;
    }

    submissionLock.current = true;
    setFormStatus('submitting');

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) throw new Error('Contact request failed');

      setForm(initialForm);
      setErrors({});
      setFormStatus('success');
    } catch {
      setFormStatus('error');
    } finally {
      submissionLock.current = false;
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }

    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyStatus('idle'), 2400);
  };

  const statusMessages = {
    unconfigured: 'No message was sent. The contact form is not connected yet; please email me directly.',
    submitting: 'Sending your message…',
    success: 'Your message has been sent. Thank you for reaching out.',
    error: 'Your message could not be sent. Please try again or email me directly.',
  };

  return (
    <section
      id="contact"
      className="portfolio-section contact-section"
      aria-labelledby="contact-title"
      ref={sectionRef}
    >
      <div className="contact-container">
        <header className="contact-intro">
          <p className="contact-eyebrow">LET&apos;S CONNECT <span>/</span> 01</p>
          <h2 className="contact-heading" id="contact-title">
            <span className="contact-heading-mask"><span className="contact-heading-line">Have a <em>project</em> in mind?</span></span>
            <span className="contact-heading-mask"><span className="contact-heading-line contact-heading-accent">Let&apos;s make it happen.</span></span>
          </h2>
        </header>

        <address className="contact-details">
          <p className="contact-supporting">
            I&apos;m always open to exciting opportunities, meaningful collaborations and conversations about technology.
          </p>
          <p className="contact-availability"><span aria-hidden="true" /> Open to opportunities.</p>

          <div className="contact-email-actions">
            <a className="contact-email-link" href={`mailto:${email}?subject=Portfolio%20Inquiry`}>
              <Mail aria-hidden="true" />
              <span>{email}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              className="contact-copy-button"
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy ${email} to clipboard`}
            >
              {copyStatus === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              <span>{copyStatus === 'copied' ? 'Copied' : 'Copy email'}</span>
            </button>
            <span className="contact-copy-status" role="status" aria-live="polite">
              {copyStatus === 'error' ? 'Clipboard unavailable. Select the email address to copy it.' : ''}
            </span>
          </div>

          <nav className="contact-socials" aria-label="Social profiles">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile, opens in a new tab">
              <Github aria-hidden="true" /> <span>GitHub</span> <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile, opens in a new tab">
              <Linkedin aria-hidden="true" /> <span>LinkedIn</span> <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
        </address>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <p className="contact-form-heading">Send a note <span>and let&apos;s start there.</span></p>
          {!contactEndpoint && (
            <p className="contact-form-notice">
              Form delivery is not configured yet. Use the direct email link while an endpoint is being connected.
            </p>
          )}

          <div className="contact-fields">
            <div className="contact-field">
              <label htmlFor="contact-name">Full name <span aria-hidden="true">*</span></label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={updateField}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && <span className="contact-field-error" id="contact-name-error">{errors.name}</span>}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={form.email}
                onChange={updateField}
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && <span className="contact-field-error" id="contact-email-error">{errors.email}</span>}
            </div>

            <div className="contact-field contact-field--wide">
              <label htmlFor="contact-subject">Subject <span aria-hidden="true">*</span></label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={updateField}
                required
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              />
              {errors.subject && <span className="contact-field-error" id="contact-subject-error">{errors.subject}</span>}
            </div>

            <div className="contact-field contact-field--wide">
              <label htmlFor="contact-message">Message <span aria-hidden="true">*</span></label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={form.message}
                onChange={updateField}
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && <span className="contact-field-error" id="contact-message-error">{errors.message}</span>}
            </div>
          </div>

          <div className="contact-submit-row">
            <button className="contact-form-submit" type="submit" disabled={formStatus === 'submitting'}>
              {formStatus === 'submitting' ? <LoaderCircle className="contact-spinner" aria-hidden="true" /> : <Send aria-hidden="true" />}
              <span>{formStatus === 'submitting' ? 'Sending' : 'Send message'}</span>
              {formStatus !== 'submitting' && <ArrowUpRight aria-hidden="true" />}
            </button>
            {formStatus !== 'idle' && (
              <p
                className={`contact-form-status contact-form-status--${formStatus}`}
                role={formStatus === 'error' ? 'alert' : 'status'}
                aria-live={formStatus === 'error' ? 'assertive' : 'polite'}
              >
                {statusMessages[formStatus]}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export const ContactFooter = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const context = gsap.context(() => {
      if (reducedMotion.matches) return;

      gsap.fromTo(footer.querySelectorAll('.contact-footer-item'), { y: 10, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: footer, start: 'top 96%', once: true },
      });
    }, footer);

    const handleMotionChange = () => {
      if (reducedMotion.matches) context.revert();
    };
    reducedMotion.addEventListener('change', handleMotionChange);

    return () => {
      reducedMotion.removeEventListener('change', handleMotionChange);
      context.revert();
    };
  }, []);

  return (
    <footer className="portfolio-footer contact-footer" ref={footerRef}>
      <div className="contact-footer-inner">
        <div className="contact-footer-item contact-footer-credit">
          <p>© 2026 Yash Sahane.</p>
          <span>Pune, India</span>
        </div>
        <p className="contact-footer-item contact-footer-made">Made with curiosity &amp; code.</p>
        <a className="contact-footer-item contact-back-top" href="#hero" aria-label="Back to top">
          <span>Back to top</span>
          <ArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};

export default Contact;