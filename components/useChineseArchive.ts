'use client';

import { useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';

function subscribe(notify: () => void) {
  window.addEventListener('hashchange', notify);
  window.addEventListener('popstate', notify);
  return () => {
    window.removeEventListener('hashchange', notify);
    window.removeEventListener('popstate', notify);
  };
}

function chineseArchive() {
  return /^#updates-zh(?:-|$)/.test(window.location.hash);
}

// The two editions share one static route. Native anchors also work without JS.
export function useChineseArchive() {
  const pathname = usePathname();
  const chinese = useSyncExternalStore(subscribe, chineseArchive, () => false);
  return /\/updates\/?$/.test(pathname ?? '') && chinese;
}
