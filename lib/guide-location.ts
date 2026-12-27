'use client';

import { useSyncExternalStore } from 'react';

function subscribe(update: () => void) {
  window.addEventListener('popstate', update);
  window.addEventListener('hashchange', update);
  window.addEventListener('guidechange', update);
  window.addEventListener('publicationyearchange', update);
  return () => {
    window.removeEventListener('popstate', update);
    window.removeEventListener('hashchange', update);
    window.removeEventListener('guidechange', update);
    window.removeEventListener('publicationyearchange', update);
  };
}

// Carry just this parameter through translation and browser history. The
// server renders the default topic, including when a crawler has no script.
export function useGuideLocation() {
  return useSyncExternalStore(subscribe,
    () => new URLSearchParams(window.location.search).get('guide') || '', () => '');
}

// Both languages use the same stable IDs for the eight research subareas.
export function useSubareaAnchor() {
  return useSyncExternalStore(subscribe, () => {
    const hash = window.location.hash;
    return hash && document.getElementById(hash.slice(1))?.matches('[data-subarea]') ? hash : '';
  }, () => '');
}

// Only stable, language-neutral destinations survive a translation.
export function useReadingPosition(slug: string) {
  return useSyncExternalStore(subscribe, () => {
    if (slug === 'Publications') {
      const year = new URLSearchParams(window.location.search).get('year');
      return year && /^\d{4}$/.test(year) && document.querySelector('[data-publication-year="' + year + '"]')
        ? '?year=' + year : '';
    }
    const hash = window.location.hash;
    if (!document.getElementById(hash.slice(1))) return '';
    if (slug === 'CV' && /^#cv-(education|experience|service|publications|paper-\d+)$/.test(hash)) return hash;
    if (slug === 'Projects' && /^#project-[\w-]+$/.test(hash)) return hash;
    return hash === '#problem-heading' ? hash : '';
  }, () => '');
}

export function selectTopic(slug: string, alternate = false) {
  setGuideLocation(slug + (alternate ? '.alternate' : ''), new URL(window.location.href));
}

export function setGuideLocation(selection: string, url: URL) {
  if (selection) url.searchParams.set('guide', selection);
  else url.searchParams.delete('guide');
  window.history.replaceState(null, '', url);
  window.dispatchEvent(new Event('guidechange'));
}
