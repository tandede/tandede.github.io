'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function InteractionLayer() {
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('has-motion');
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const motionItems = Array.from(document.querySelectorAll<HTMLElement>('[data-motion]'));
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.top-nav a[href^="#"], .side-nav-panel a[href^="#"]'));
    // Main anchors wrap their disclosure. Card anchors can be inside two closed disclosures.
    const expandSection = (hash: string) => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      const section = target.closest('main section[id]');
      const fold = section?.querySelector<HTMLDetailsElement>('details.section-fold');
      const subsection = target.closest<HTMLDetailsElement>('details.opensource-subsection');
      const closed = [fold, subsection].filter(node => node && !node.open);
      if (!closed.length) return;
      closed.forEach(node => node?.setAttribute('open', ''));

      // The native scroll may stop early while the section is still growing.
      if (target !== section) {
        window.requestAnimationFrame(async () => {
          const ancestors = [section, fold, subsection?.querySelector('.opensource-subsection-content')];
          const animations = ancestors.flatMap(node => node?.getAnimations() ?? []);
          await Promise.allSettled(animations.map(animation => animation.finished));
          if (target.isConnected && window.location.hash === hash && target.getClientRects().length) {
            target.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        });
      }
    };
    const handleAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (link) expandSection(link.hash);
    };
    const handleHash = () => expandSection(window.location.hash);
    if (navLinks.length) {
      handleHash();
      document.addEventListener('click', handleAnchor);
      window.addEventListener('hashchange', handleHash);
    }
    const detailPage = document.querySelector<HTMLElement>('.detail-page');
    if (detailPage) {
      const detailAccent = window.getComputedStyle(detailPage).getPropertyValue('--detail-accent').trim();
      if (detailAccent) document.documentElement.style.setProperty('--progress-color', detailAccent);
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      // A tall grid (notably the mobile open-source list) can never occupy
      // 12% of its own height inside the viewport. A small threshold keeps
      // reveal-once motion without leaving long sections permanently hidden.
      { threshold: 0.01, rootMargin: '0px 0px -6% 0px' },
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    const motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-motion-visible');
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -6% 0px' },
    );
    motionItems.forEach((item) => motionObserver.observe(item));

    let activeGlow: HTMLElement | null = null;
    const clearActiveGlow = () => {
      activeGlow?.classList.remove('is-glow-active');
      activeGlow = null;
    };

    const updatePagePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-glow]') : null;
      if (target !== activeGlow) {
        activeGlow?.classList.remove('is-glow-active');
        activeGlow = target;
        activeGlow?.classList.add('is-glow-active');
      }
      if (target) {
        const bounds = target.getBoundingClientRect();
        target.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
        target.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
      }
    };
    window.addEventListener('pointermove', updatePagePointer, { passive: true });
    window.addEventListener('blur', clearActiveGlow);

    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
      document.documentElement.classList.toggle('is-at-top', window.scrollY < 40);
      document.documentElement.style.setProperty('--hero-shift', `${Math.min(window.scrollY * 0.075, 54)}px`);

      let activeId = 'top';
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 150) activeId = section.id;
      });
      if (scrollable > 0 && window.scrollY >= scrollable - 1) activeId = sections.at(-1)?.id ?? activeId;

      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${activeId}`;
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      motionObserver.disconnect();
      clearActiveGlow();
      window.removeEventListener('pointermove', updatePagePointer);
      window.removeEventListener('blur', clearActiveGlow);
      window.removeEventListener('scroll', updateScroll);
      document.removeEventListener('click', handleAnchor);
      window.removeEventListener('hashchange', handleHash);
      document.documentElement.classList.remove('is-at-top');
      document.documentElement.style.removeProperty('--hero-shift');
      document.documentElement.style.removeProperty('--progress-color');
      document.documentElement.style.removeProperty('--pointer-x');
      document.documentElement.style.removeProperty('--pointer-y');
    };
  }, [pathname]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}
