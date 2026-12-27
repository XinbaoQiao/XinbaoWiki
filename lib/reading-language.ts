import type { SiteLanguage } from './site-navigation';

// Share the reader's last edition within this tab only. Browsers that block
// storage still support explicit switching and localized article links.
const storageKey = 'xinbaopedia-reading-language';

export function rememberLanguage(language: SiteLanguage) {
  try { sessionStorage.setItem(storageKey, language); } catch { /* Private browsing. */ }
}

export function readingLanguage(): SiteLanguage {
  try { if (sessionStorage.getItem(storageKey) === 'zh') return 'zh'; } catch { /* No stored preference. */ }
  return 'en';
}
