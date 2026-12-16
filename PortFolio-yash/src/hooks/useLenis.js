import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const useLenis = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis;
    let tickerCallback;

    const scrollToHash = (hash) => {
      if (!lenis || !hash || hash === '#') return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;

      lenis.scrollTo(target);
    };

    const handleAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;

      const hash = link.getAttribute('href');
      if (!hash || !document.getElementById(decodeURIComponent(hash.slice(1)))) return;

      event.preventDefault();
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      scrollToHash(hash);
    };

    const handlePopState = () => scrollToHash(window.location.hash);

    const start = () => {
      if (lenis || reducedMotion.matches) return;

      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
      lenis = new Lenis({
        duration: 1.05,
        easing: (progress) => 1 - (1 - progress) ** 4,
        smoothWheel: !isCoarsePointer,
        syncTouch: false,
      });

      tickerCallback = (time) => lenis?.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tickerCallback);
      document.addEventListener('click', handleAnchorClick);
      window.addEventListener('popstate', handlePopState);
    };

    const stop = () => {
      if (!lenis) return;

      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('popstate', handlePopState);
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenis = undefined;
      tickerCallback = undefined;
    };

    const handleMotionChange = () => {
      if (reducedMotion.matches) stop();
      else start();
    };

    start();
    reducedMotion.addEventListener('change', handleMotionChange);

    return () => {
      reducedMotion.removeEventListener('change', handleMotionChange);
      stop();
    };
  }, []);
};

export default useLenis;