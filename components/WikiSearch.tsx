'use client';

import { useChineseArchive } from '@/components/useChineseArchive';

import { SlidingSelection } from '@/components/SlidingSelection';
import { WikiLink } from '@/components/WikiLink';
import { prepareWikiTitleMorph } from '@/lib/wiki-view-transition';
import { useTransitionRouter } from 'next-view-transitions';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import { ChatWithXinbao } from '@/components/ChatWithXinbao';
import { toEnglishSlug } from '@/lib/wiki-metadata';
import type { SearchIndexItem } from '@/lib/wiki';

type Props = {
  hideOnPortal?: boolean;
  language?: SearchLanguage;
  onLanguageChange?: (language: SearchLanguage) => void;
  showChat?: boolean;
  variant?: 'topbar' | 'portal';
};

export type SearchLanguage = 'en' | 'zh';
type SearchResult = PreparedSearchItem & { exact: number; score: number };
type PreparedSearchItem = SearchIndexItem & {
  normalizedAliases: string[];
  normalizedSummary: string;
  normalizedText: string;
  normalizedTitle: string;
};

const searchCopy = {
  en: {
    empty: 'No matching pages',
    hint: 'Try a shorter title, a topic or a conference name.',
    close: 'Close search results',
    retry: 'Try again',
    count: (n: number) => n === 1 ? '1 result' : n + ' results',
    loading: 'Loading search index...',
    unavailable: 'Search is temporarily unavailable',
    inputAria: 'Search Xinbaopedia',
    languageAria: 'Page language',
    placeholder: 'Title or topic',
    submit: 'Search'
  },
  zh: {
    empty: '没有找到相关词条',
    hint: '试试更短的标题、研究方向或会议名称。',
    close: '关闭搜索结果',
    retry: '重试',
    count: (n: number) => n + ' 条结果',
    loading: '正在加载搜索索引……',
    unavailable: '搜索暂时不可用',
    inputAria: '搜索 Xinbaopedia',
    languageAria: '页面语言',
    placeholder: '搜索词条',
    submit: '搜索'
  }
};

let searchIndexPromise: Promise<SearchIndexItem[]> | null = null;

function searchIndexEndpoint() {
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
  return `${basePath}/search-index.json`;
}

function fetchSearchIndex() {
  searchIndexPromise ??= fetch(searchIndexEndpoint(), { cache: 'force-cache' })
    .then(async (response) => {
      if (!response.ok) throw new Error(`Search index request failed with ${response.status}`);
      const payload = await response.json() as unknown;
      if (!Array.isArray(payload)) throw new Error('Search index response is not an array');
      return payload as SearchIndexItem[];
    })
    .catch((error) => {
      searchIndexPromise = null;
      throw error;
    });
  return searchIndexPromise;
}

function normalize(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function queryTerms(query: string) {
  return normalize(query.slice(0, 180))
    .split(/[\s,.;:!?()[\]{}"'，。；：！？（）【】「」]+/)
    .filter(Boolean).slice(0, 12);
}

function prepareItem(item: SearchIndexItem): PreparedSearchItem {
  return {
    ...item,
    normalizedAliases: item.aliases.map(normalize),
    normalizedSummary: normalize(item.summary),
    normalizedText: normalize(item.text),
    normalizedTitle: normalize(item.title)
  };
}

function scoreItem(item: PreparedSearchItem, normalizedQuery: string, terms: string[]) {
  if (!normalizedQuery) return 0;

  let score = 0;
  if (item.normalizedTitle === normalizedQuery) score += 180;
  else if (item.normalizedTitle.startsWith(normalizedQuery)) score += 140;
  else if (item.normalizedTitle.includes(normalizedQuery)) score += 95;

  if (item.normalizedAliases.some((alias) => alias === normalizedQuery)) score += 150;
  else if (item.normalizedAliases.some((alias) => alias.includes(normalizedQuery))) score += 85;

  if (item.normalizedTitle.endsWith(' ' + normalizedQuery)) score += 30;
  if (item.normalizedSummary.includes(normalizedQuery)) score += 45;
  if (item.normalizedText.includes(normalizedQuery)) score += 25;

  for (const term of terms) {
    if (item.normalizedTitle.includes(term)) score += 26;
    else if (item.normalizedAliases.some((alias) => alias.includes(term))) score += 22;
    else if (item.normalizedSummary.includes(term)) score += 12;
    else if (item.normalizedText.includes(term)) score += 6;
  }

  if (score > 0 && item.slug === 'Xinbao_Qiao') score += 5;
  if (score > 0 && item.slug === 'Qiao_Xinbao_zh') score += 5;
  return score;
}

function resultExcerpt(item: PreparedSearchItem, terms: string[]) {
  const summaryMatch = terms.some((term) => item.normalizedSummary.includes(term));
  const titleMatch = terms.some((term) => item.normalizedTitle.includes(term));
  if (item.summary && (summaryMatch || titleMatch)) return item.summary;
  const text = item.text.replace(/\s+/g, ' ').trim();
  const hit = terms.map((term) => item.normalizedText.indexOf(term)).filter((n) => n >= 0).sort((a, b) => a - b)[0];
  if (hit == null || (item.summary && hit < item.title.length + item.summary.length + 5)) return item.summary || text.slice(0, 132);
  const from = Math.max(0, hit - (item.language === 'zh' ? 14 : 32));
  const start = item.language === 'en' && from ? Math.max(0, text.lastIndexOf(' ', from) + 1) : from;
  return (start ? '…' : '') + text.slice(start, start + 144).trim() + (text.length > start + 144 ? '…' : '');
}

// Treat the query literally. Never feed a search string into a regular expression.
function highlighted(text: string, terms: string[]) {
  const lower = text.toLowerCase();
  const spans = [];
  let start = 0;
  while (start < text.length) {
    let hit = text.length;
    let size = 0;
    for (const term of terms) {
      const pos = lower.indexOf(term, start);
      if (pos >= 0 && (pos < hit || (pos === hit && term.length > size))) {
        hit = pos;
        size = term.length;
      }
    }
    spans.push(text.slice(start, hit));
    if (!size) break;
    spans.push(<mark key={hit}>{text.slice(hit, hit + size)}</mark>);
    start = hit + size;
  }
  return spans;
}

function resultType(item: SearchIndexItem) {
  if (item.type === 'publication') return item.language === 'zh' ? '论文' : 'Paper';
  if (item.language === 'zh' && item.type === 'Academic advisor') return '导师';
  return item.type;
}

export function WikiSearch({
  hideOnPortal = false,
  language,
  onLanguageChange,
  showChat = true,
  variant = 'topbar'
}: Props) {
  const pathname = usePathname();
  // The root layout has no child segment on the homepage, even when Vercel
  // prerenders it at /index and the browser subsequently hydrates at /.
  const segment = useSelectedLayoutSegment();
  const generatedId = useId();
  const comboboxId = `${generatedId}-combobox`;
  const listboxId = `${generatedId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [items, setItems] = useState<SearchIndexItem[]>([]);
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [composing, setComposing] = useState(false);

  const preferredLanguage: SearchLanguage = useChineseArchive() || pathname?.includes('_zh') || pathname?.includes('/Qiao_Xinbao_zh/') ? 'zh' : 'en';
  const activeLanguage = language ?? preferredLanguage;
  const preparedItems = useMemo(() => items.map(prepareItem), [items]);
  const languageItems = useMemo(
    () => preparedItems.filter((item) => item.language === activeLanguage),
    [activeLanguage, preparedItems]
  );
  const counterparts = useMemo(() => new Map(preparedItems
    .filter((item) => item.language !== activeLanguage)
    .map((item) => [toEnglishSlug(item.slug), item])), [preparedItems, activeLanguage]);
  const normalizedQuery = normalize(query.slice(0, 180));
  const terms = useMemo(() => queryTerms(query), [query]);
  const results = useMemo<SearchResult[]>(() => {
    if (!normalizedQuery || !terms.length) return [];
    return languageItems
      .map((item) => {
        const other = counterparts.get(toEnglishSlug(item.slug));
        const names = other ? [other.normalizedTitle, ...other.normalizedAliases] : [];
        // Exact names in either edition outrank partial mentions in a paper or its abstract.
        const exact = item.normalizedTitle === normalizedQuery ? 3 :
          other?.normalizedTitle === normalizedQuery ? 2 :
          item.normalizedAliases.includes(normalizedQuery) || names.includes(normalizedQuery) ? 1 : 0;
        const bilingual = names.some((name) => name.includes(normalizedQuery)) ? 65 : 0;
        return { ...item, exact, score: Math.max(bilingual, scoreItem(item, normalizedQuery, terms)) };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.exact - a.exact || b.score - a.score || a.title.localeCompare(b.title));
  }, [languageItems, counterparts, normalizedQuery, terms]);
  const showResults = open && Boolean(normalizedQuery);
  const activeResult = showResults && results.length ? results[active] : undefined;
  const activeOptionId = activeResult ? `${generatedId}-option-${activeResult.slug}` : undefined;

  const loadItems = useCallback(async () => {
    if (loadState === 'loading' || loadState === 'ready') return;
    setLoadState('loading');
    try {
      setItems(await fetchSearchIndex());
      setLoadState('ready');
    } catch {
      setLoadState('error');
    }
  }, [loadState]);

  useEffect(() => {
    setActive(0);
  }, [normalizedQuery]);

  useEffect(() => {
    if (active >= results.length) setActive(Math.max(0, results.length - 1));
  }, [active, results.length]);

  useEffect(() => {
    setOpen(false);
    setActive(0);
  }, [activeLanguage, pathname]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onFocus(event: FocusEvent) {
      if (!rootRef.current?.querySelector('form')?.contains(event.target as Node) &&
          !rootRef.current?.querySelector('.wiki-search-panel')?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('focusin', onFocus);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('focusin', onFocus);
    };
  }, []);

  useEffect(() => {
    if (!showResults) return;
    const root = rootRef.current;
    if (!root) return;
    const viewport = window.visualViewport;
    function measure(reveal = false) {
      if (!root) return;
      const top = viewport?.offsetTop ?? 0;
      const height = viewport?.height ?? window.innerHeight;
      const bottom = root.getBoundingClientRect().bottom;
      // On a phone the keyboard can leave less than one readable result.
      if (reveal && bottom > top + height - 300 && bottom > top + 100 && root.contains(document.activeElement)) {
        // A centered landing page may have no scroll range until results open.
        const distance = bottom - top - 80;
        if (document.documentElement.scrollHeight - window.innerHeight - window.scrollY < distance) {
          root.dataset.searchRoom = '';
        }
        window.scrollBy({ top: distance, behavior: 'instant' });
      }
      const available = top + height - root.getBoundingClientRect().bottom - 18;
      root.style.setProperty('--search-space', `${Math.max(88, Math.floor(available))}px`);
    }
    const resize = () => measure(true);
    const scroll = () => measure();
    resize();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize);
    viewport?.addEventListener('resize', resize);
    viewport?.addEventListener('scroll', scroll);
    return () => {
      delete root.dataset.searchRoom;
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
      viewport?.removeEventListener('resize', resize);
      viewport?.removeEventListener('scroll', scroll);
    };
  }, [showResults]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !activeOptionId) return;
    const option = document.getElementById(activeOptionId);
    if (!option) return;
    const box = list.getBoundingClientRect();
    const row = option.getBoundingClientRect();
    if (row.top < box.top || row.height > box.height) list.scrollTop += row.top - box.top;
    else if (row.bottom > box.bottom) list.scrollTop += row.bottom - box.bottom;
  }, [activeOptionId, normalizedQuery]);

  const router = useTransitionRouter();

  function goTo(item: SearchIndexItem | undefined) {
    if (!item) return;
    setOpen(false);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chip = document.querySelector<HTMLElement>(
      `[data-wiki-title-vt][data-vt-slug="${typeof CSS !== 'undefined' && 'escape' in CSS ? CSS.escape(item.slug) : item.slug}"]`
    );
    prepareWikiTitleMorph(item.slug, chip, { labelText: item.title, destTitle: item.title });
    if (reduceMotion || !('startViewTransition' in document)) {
      window.location.assign(item.href);
      return;
    }
    router.push(item.href);
  }

  if (hideOnPortal && segment === null) return null;
  const copy = searchCopy[activeLanguage];

  const rootClassName = [
    'wiki-search',
    `wiki-search-${variant}`,
    showChat ? '' : 'wiki-search-no-chat'
  ].filter(Boolean).join(' ');

  return (
    <div className={rootClassName} role="search" ref={rootRef}>
      {showChat && <ChatWithXinbao language={activeLanguage} />}
      <form
        className="wiki-search-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (composing) return;
          if (!showResults && normalizedQuery) setOpen(true);
          else goTo(results[active] || results[0]);
        }}
      >
        <div className="wiki-search-fields">
          <input
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            aria-controls={listboxId}
            aria-expanded={showResults}
            aria-label={copy.inputAria}
            autoComplete="off"
            id={comboboxId}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
              void loadItems();
            }}
            onCompositionEnd={() => setComposing(false)}
            onCompositionStart={() => setComposing(true)}
            onClick={() => setOpen(true)}
            onFocus={() => {
              setOpen(true);
              void loadItems();
            }}
            onKeyDown={(event) => {
              const isIme = event.nativeEvent.isComposing || event.key === 'Process' || event.keyCode === 229;
              if (isIme) return;
              if (event.key === 'Escape' && showResults) {
                event.preventDefault();
                setOpen(false);
                return;
              }
              if (!results.length) return;
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setOpen(true);
                setActive((index) => (index + 1) % results.length);
              }
              if (event.key === 'ArrowUp') {
                event.preventDefault();
                setOpen(true);
                setActive((index) => (index - 1 + results.length) % results.length);
              }
              if (event.key === 'Enter' && results.length) {
                event.preventDefault();
                goTo(results[active] || results[0]);
              }
            }}
            placeholder={copy.placeholder}
            role="combobox"
            type="search"
            value={query}
          />
          {onLanguageChange && variant === 'portal' ? (
            <SlidingSelection aria-label={copy.languageAria} className="wiki-search-language-seg" role="group">
              {([
                ['en', 'EN'],
                ['zh', '中文']
              ] as const).map(([code, label]) => (
                <button
                  aria-pressed={activeLanguage === code}
                  className={['wiki-search-language-seg-button', activeLanguage === code ? 'is-active' : ''].filter(Boolean).join(' ')}
                  key={code}
                  onClick={() => {
                    onLanguageChange(code);
                    setOpen(false);
                  }}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </SlidingSelection>
          ) : null}
          <button className="wiki-search-submit" type="submit">{copy.submit}</button>
        </div>
      </form>
      {showResults && (
        <div className="wiki-search-panel">
          <div className="wiki-search-tools">
            <span role="status">
              {loadState === 'loading' ? copy.loading : loadState === 'error' ? copy.unavailable :
                results.length ? copy.count(results.length) : copy.empty}
            </span>
            <button type="button" aria-label={copy.close} onClick={() => {
              if (window.matchMedia('(pointer: fine)').matches) rootRef.current?.querySelector('input')?.focus({ preventScroll: true });
              setOpen(false);
            }}>×</button>
          </div>
          {loadState === 'error' && <button className="wiki-search-retry" type="button" onClick={loadItems}>{copy.retry}</button>}
          {loadState === 'ready' && !results.length && <p className="wiki-search-empty">{copy.hint}</p>}
          <div aria-label={copy.inputAria} className="wiki-search-list" id={listboxId} ref={listRef} role="listbox">
            {results.map((item, index) => (
              <WikiLink
                aria-selected={index === active}
                className="wiki-search-result"
                href={item.href}
                id={`${generatedId}-option-${item.slug}`}
                key={item.slug}
                onClick={() => setOpen(false)}
                role="option"
                tabIndex={-1}
                titleMorphLabel={<span className="wiki-search-result-title">{highlighted(item.title, terms)}</span>}
                titleMorphSlug={item.slug}
                titleMorphDestTitle={item.title}
              >
                <span className="wiki-search-result-excerpt">
                  <span className="wiki-search-result-meta">{resultType(item)} · </span>
                  {highlighted(resultExcerpt(item, terms), terms)}
                </span>
              </WikiLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
