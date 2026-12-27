'use client';

import { useSyncExternalStore } from 'react';

function subscribe(update: () => void) {
  window.addEventListener('popstate', update);
  window.addEventListener('hashchange', update);
  window.addEventListener('guidechange', update);
  return () => {
    window.removeEventListener('popstate', update);
    window.removeEventListener('hashchange', update);
    window.removeEventListener('guidechange', update);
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

export function selectTopic(slug: string, alternate = false) {
  setGuideLocation(slug + (alternate ? '.alternate' : ''), new URL(window.location.href));
}

export function setGuideLocation(selection: string, url: URL) {
  if (selection) url.searchParams.set('guide', selection);
  else url.searchParams.delete('guide');
  window.history.replaceState(null, '', url);
  window.dispatchEvent(new Event('guidechange'));
}
