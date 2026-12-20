'use client';

import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from 'react';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function decodeHashId(href: string) {
  const raw = href.startsWith('#') ? href.slice(1) : href;
  if (!raw) return '';
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function ArticleContents({ children, label }: { children: ReactNode; label: string }) {
  const [compact, setCompact] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const flashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 720px)');
    const update = () => setCompact(mobile.matches);
    update();
    mobile.addEventListener('change', update);
    return () => mobile.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const page = document.querySelector('.wiki-page');
    const target = page instanceof HTMLElement ? page : document.documentElement;
    const GAP_PX = 14;
    let debounceTimer: number | null = null;

    function applyOffset() {
      if (window.matchMedia('(max-width: 720px)').matches) {
        target.style.setProperty('--wiki-sticky-toc-offset', '12px');
        return;
      }
      if (!nav) {
        target.style.setProperty('--wiki-sticky-toc-offset', '168px');
        return;
      }
      const sticky = getComputedStyle(nav).position === 'sticky';
      const height = sticky ? nav.getBoundingClientRect().height : 0;
      const px = sticky ? Math.ceil(height + GAP_PX) : 12;
      target.style.setProperty('--wiki-sticky-toc-offset', `${Math.max(px, 12)}px`);
    }

    function scheduleOffset() {
      if (debounceTimer != null) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        debounceTimer = null;
        applyOffset();
      }, 80);
    }

    applyOffset();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => scheduleOffset()) : null;
    if (nav && ro) ro.observe(nav);
    window.addEventListener('resize', scheduleOffset);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', scheduleOffset);
      if (debounceTimer != null) window.clearTimeout(debounceTimer);
      target.style.removeProperty('--wiki-sticky-toc-offset');
    };
  }, [compact]);

  useEffect(() => {
    const contentsNav = navRef.current;
    if (contentsNav == null) return;
    const root: HTMLElement = contentsNav;

    let sectionCache: HTMLElement[] = [];
    const linksById = new Map<string, HTMLAnchorElement>();
    let activeLink = root.querySelector<HTMLAnchorElement>('a[aria-current]');
    let jumpPosition: number | null = null;
    let scrollFrame: number | null = null;
    let flashFrame: number | null = null;
    let flashed: HTMLElement | null = null;

    function clearFlashTimer() {
      if (flashFrame != null) window.cancelAnimationFrame(flashFrame);
      flashed?.classList.remove('wiki-heading-flash');
      flashed = null;
      if (flashTimerRef.current != null) {
        window.clearTimeout(flashTimerRef.current);
        flashTimerRef.current = null;
      }
    }

    function flashHeading(heading: HTMLElement) {
      clearFlashTimer();
      flashed = heading;
      // Restart animation on next frame without sync layout thrash.
      flashFrame = window.requestAnimationFrame(() => {
        flashFrame = null;
        heading.classList.add('wiki-heading-flash');
      });
      flashTimerRef.current = window.setTimeout(() => {
        heading.classList.remove('wiki-heading-flash');
        flashTimerRef.current = null;
      }, prefersReducedMotion() ? 420 : 560);
    }

    function refreshCaches() {
      sectionCache = [];
      linksById.clear();
      for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
        const id = decodeHashId(link.getAttribute('href') || '');
        const section = document.getElementById(id);
        if (!section) continue;
        sectionCache.push(section);
        linksById.set(id, link);
      }
    }

    function markCurrent(id: string) {
      const next = linksById.get(id);
      if (!next || next === activeLink) return;
      activeLink?.removeAttribute('aria-current');
      next.setAttribute('aria-current', 'true');
      activeLink = next;
    }

    function pickCurrent() {
      if (!sectionCache.length) refreshCaches();
      if (!sectionCache.length) return;

      // Headings follow document order. Find the last one above the reading line.
      const threshold = window.innerHeight * 0.28;
      let low = 0;
      let high = sectionCache.length;
      while (low + 1 < high) {
        const mid = Math.floor((low + high) / 2);
        if (sectionCache[mid].getBoundingClientRect().top <= threshold) low = mid;
        else high = mid;
      }
      let current = sectionCache[low];
      if (
        window.scrollY > 0
        && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      ) {
        current = sectionCache[sectionCache.length - 1];
      }
      markCurrent(current.id);
    }

    function onScroll() {
      // Ignore only the scroll generated by the instant TOC jump. A wheel
      // or touch gesture can take over immediately, even during the flash.
      if (jumpPosition === window.scrollY) return;
      jumpPosition = null;
      // Always sample the last position, including short wheel and touch bursts.
      if (scrollFrame != null) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = null;
        pickCurrent();
      });
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const eventTarget = event.target;
      if (!(eventTarget instanceof Element)) return;
      const link = eventTarget.closest('a[href^="#"]');
      if (!(link instanceof HTMLAnchorElement) || !root.contains(link)) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const id = decodeHashId(href);
      const heading = id ? document.getElementById(id) : null;
      if (!heading) return;

      event.preventDefault();

      // Immediate active-state feedback before scroll.
      if (!linksById.size) refreshCaches();
      markCurrent(id);

      if (scrollFrame != null) window.cancelAnimationFrame(scrollFrame);
      scrollFrame = null;

      // Collapse mobile TOC before scrolling so layout height matches final state.
      const details = root.querySelector('details.wiki-contents-mobile');
      if (details instanceof HTMLDetailsElement && details.open) {
        details.open = false;
      }

      // Instant jump: native smooth has no duration control and feels lagged.
      heading.scrollIntoView({ behavior: 'auto', block: 'start' });
      jumpPosition = window.scrollY;
      flashHeading(heading);
      if (typeof heading.focus === 'function') {
        try {
          heading.focus({ preventScroll: true });
        } catch {
          heading.focus();
        }
      }

      if (window.location.hash !== href) {
        history.pushState(null, '', href);
      }
    }

    refreshCaches();
    root.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', pickCurrent);
    pickCurrent();

    return () => {
      root.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      if (scrollFrame != null) window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener('resize', pickCurrent);
      clearFlashTimer();
    };
  }, [compact, children]);

  const links = Children.toArray(children).filter((child) => (
    !isValidElement<{ className?: string }>(child) || child.props.className !== 'wiki-contents-label'
  ));

  return (
    <>
      <nav aria-label={label} className="wiki-article-contents" id="wiki-on-this-page" ref={navRef}>
        {compact ? (
          <details className="wiki-contents-mobile">
            <summary>{label}</summary>
            {links}
          </details>
        ) : children}
      </nav>
    </>
  );
}
