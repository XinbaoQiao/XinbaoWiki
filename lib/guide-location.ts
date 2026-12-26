'use client';

import { useSyncExternalStore } from 'react';

function subscribe(update: () => void) {
  window.addEventListener('popstate', update);
  window.addEventListener('guidechange', update);
  return () => {
    window.removeEventListener('popstate', update);
    window.removeEventListener('guidechange', update);
  };
}

// Carry just this parameter through translation and browser history. The
// server renders the default topic, including when a crawler has no script.
export function useGuideLocation() {
  return useSyncExternalStore(subscribe,
    () => new URLSearchParams(window.location.search).get('guide') || '', () => '');
}

export function selectTopic(slug: string, alternate = false) {
  const url = new URL(window.location.href);
  url.searchParams.set('guide', slug + (alternate ? '.alternate' : ''));
  window.history.replaceState(null, '', url);
  window.dispatchEvent(new Event('guidechange'));
}
