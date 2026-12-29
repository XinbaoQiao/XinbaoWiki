'use client';

import { ProfileLink } from '@/components/ProfileLink';
import type { SidebarNavItem } from '@/components/SidebarClient';
import { VisitorAtlasDisclosure } from '@/components/VisitorAtlasDisclosure';
import { PaperAcceptancePreview } from '@/components/PaperAcceptancePreview';
import { WikiLink } from '@/components/WikiLink';
import { wikiSlugFromHref } from '@/lib/wiki-view-transition';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { readingLanguage, rememberLanguage } from '@/lib/reading-language';
import { WikiSearch, type SearchLanguage } from '@/components/WikiSearch';
import { getRecentSiteUpdates } from '@/lib/site-updates';
import { SlidingSelection } from '@/components/SlidingSelection';
import {
  useAnimatedDisclosure,
  DISCLOSURE_HEIGHT_MS,
  DISCLOSURE_HEIGHT_EASE,
  type DisclosureHeightAnimateInfo
} from '@/components/useAnimatedDisclosure';
import { HomeScrollIntro } from '@/components/HomeScrollIntro';
import type { PaperHighlightCatalog } from '@/lib/paper-highlights';

type LocalizedText = Record<SearchLanguage, string>;
type BrowseView = 'list' | 'cube';
type UpdatesView = 'compact' | 'detailed';
type CubeFace = 'top' | 'front' | 'right';
type TouchCubeAngle = 'top' | 'front' | 'right';
type PortalEntry = { href: string; slug: string; summary: string; title: string };
type PortalGroup = {
  label: LocalizedText;
  links: Record<SearchLanguage, PortalEntry[]>;
};
type PortalSection = {
  title: LocalizedText;
  groups: PortalGroup[];
};
type Props = {
  navigation: SidebarNavItem[];
  paperHighlights: PaperHighlightCatalog;
  updatesAsOf: string;
};

const browseLabels: LocalizedText = {
  en: 'Browse Xinbaopedia',
  zh: '浏览 Xinbaopedia'
};

const browseViewLabels = {
  en: { cube: 'Cube', group: 'Browse view', list: 'List' },
  zh: { cube: '魔方', group: '浏览视图', list: '列表' }
} satisfies Record<SearchLanguage, Record<BrowseView | 'group', string>>;

const browseStatusLabels = {
  en: { error: 'The directory is temporarily unavailable.', loading: 'Loading the directory…', retry: 'Retry' },
  zh: { error: '目录暂时不可用。', loading: '正在加载目录……', retry: '重试' }
} satisfies Record<SearchLanguage, { error: string; loading: string; retry: string }>;

const cubePinLabels = {
  en: { pin: 'Pin current face', unpin: 'Unpin current face' },
  zh: { pin: '固定当前面', unpin: '取消固定当前面' }
} satisfies Record<SearchLanguage, { pin: string; unpin: string }>;

const cubeReturnLabels = {
  en: { label: 'Back', ariaLabel: 'Return to the initial cube' },
  zh: { label: '返回', ariaLabel: '返回初始魔方' }
} satisfies Record<SearchLanguage, { ariaLabel: string; label: string }>;

const cubeFaceNames = ['top', 'front', 'right'] as const;
const touchCubeAngles = ['top', 'front', 'right'] as const;
const cubeHoverIntentMs = 150;
const touchCubeDragThresholdPx = 10;
const touchCubeSwipeThresholdPx = 34;

type TouchCubeGesture = {
  lastX: number;
  mode: 'pending' | 'rotate' | 'scroll';
  pointerId: number;
  startX: number;
  startY: number;
};


const sectionToggleLabels = {
  en: {
    collapse: 'Collapse homepage sections',
    foldExtreme: 'Show only the name Xinbao Qiao',
    restoreFolded: 'Restore the folded homepage'
  },
  zh: {
    collapse: '折叠首页板块',
    foldExtreme: '极限折叠，仅显示 Xinbao Qiao',
    restoreFolded: '恢复为折叠状态'
  }
} satisfies Record<SearchLanguage, { collapse: string; foldExtreme: string; restoreFolded: string }>;


const updateLabels = {
  en: {
    title: 'Latest Updates',
    window: 'Scrollable latest updates'
  },
  zh: {
    title: '最新动态',
    window: '可滚动的最新动态'
  }
} satisfies Record<SearchLanguage, { title: string; window: string }>;

const updatesViewLabels = {
  en: { compact: 'Compact', detailed: 'Full', group: 'Updates view' },
  zh: { compact: '紧凑', detailed: '详细', group: '动态视图' }
} satisfies Record<SearchLanguage, Record<UpdatesView | 'group', string>>;

function withBasePath(pathname: string) {
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
  return basePath ? `${basePath}${pathname}` : pathname;
}

async function fetchPortalDirectory() {
  const response = await fetch(withBasePath('/portal-directory.json'), {
    cache: 'force-cache',
    credentials: 'same-origin'
  });
  if (!response.ok) throw new Error(`directory ${response.status}`);
  return (await response.json()) as PortalSection[];
}

export function HomepagePortal({ navigation, paperHighlights, updatesAsOf }: Props) {
  const [language, setEdition] = useState<SearchLanguage>('en');
  useLayoutEffect(() => { setEdition(readingLanguage()); }, []);
  function setLanguage(next: SearchLanguage) {
    rememberLanguage(next);
    setEdition(next);
  }
  const [directorySections, setDirectorySections] = useState<PortalSection[]>([]);
  const [directoryStatus, setDirectoryStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [updatesAsOfDate, setUpdatesAsOfDate] = useState(updatesAsOf);
  const [browseView, setBrowseView] = useState<BrowseView>('list');
  const [activeCubeFace, setActiveCubeFace] = useState<CubeFace | null>(null);
  const [cubeFaceSettled, setCubeFaceSettled] = useState(false);
  const [pinnedCubeFace, setPinnedCubeFace] = useState<CubeFace | null>(null);
  const [touchCubeAngle, setTouchCubeAngle] = useState<TouchCubeAngle>('front');
  const cubeGridRef = useRef<HTMLDivElement>(null);
  const dragFrameRef = useRef<number | null>(null);
  const draggedCubeRef = useRef(false);
  const suppressHoverRef = useRef(false);
  const focusCubeRef = useRef<CubeFace | null>(null);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [newsOpen, setNewsOpen] = useState(false);
  const [updatesView, setUpdatesView] = useState<UpdatesView>('compact');
  const [acceptanceResetKey, setAcceptanceResetKey] = useState(0);
  const [activityOpen, setActivityOpen] = useState(false);
  const cubeHoverIntentRef = useRef<number | null>(null);
  const cubeStageRef = useRef<HTMLDivElement>(null);
  const touchCubeGestureRef = useRef<TouchCubeGesture | null>(null);
  const collapsibleSections = { activity: activityOpen, browse: browseOpen, news: newsOpen };
  const allSectionsClosed = Object.values(collapsibleSections).every((open) => !open);
  const [layoutMode, setLayoutMode] = useState<'expanded' | 'collapsed' | 'nameOnly'>('collapsed');
  /** Keep PaperAcceptance mounted after first open / name-only so re-open is instant. */
  const [acceptanceWarm, setAcceptanceWarm] = useState(false);
  const portalRef = useRef<HTMLElement>(null);
  const layoutFlipFromRef = useRef<DOMRect | null>(null);
  const layoutFlipAnimRef = useRef<Animation | null>(null);
  const portalCenterAnimRef = useRef<Animation | null>(null);
  const layoutModeRef = useRef(layoutMode);
  layoutModeRef.current = layoutMode;
  const openFlagsRef = useRef({ news: newsOpen, browse: browseOpen, activity: activityOpen });
  openFlagsRef.current = { news: newsOpen, browse: browseOpen, activity: activityOpen };

  const readTranslateY = (el: HTMLElement) => {
    const transform = getComputedStyle(el).transform;
    if (!transform || transform === 'none') return 0;
    try {
      return new DOMMatrixReadOnly(transform).m42;
    } catch {
      return 0;
    }
  };

  const computeCollapsedCenterY = (portal: HTMLElement, heightOverride?: number) => {
    const height = heightOverride ?? portal.getBoundingClientRect().height;
    if (height <= 0) return 0;
    const currentY = readTranslateY(portal);
    const layoutTop = portal.getBoundingClientRect().top - currentY;
    // Leave the space reserved by the shell for the fixed introduction link.
    const shell = portal.closest('.wiki-shell');
    const reserved = shell ? parseFloat(getComputedStyle(shell).paddingBottom) : 0;
    const free = window.innerHeight - height;
    const desiredTop = Math.min(free / 2, free - reserved);
    return Math.max(0, desiredTop - layoutTop);
  };

  const portalCenterRafRef = useRef<number | null>(null);
  const portalScrollPinCleanupRef = useRef<(() => void) | null>(null);
  const stopPortalCenterSync = () => {
    if (portalCenterRafRef.current != null) {
      cancelAnimationFrame(portalCenterRafRef.current);
      portalCenterRafRef.current = null;
    }
    portalScrollPinCleanupRef.current?.();
    portalScrollPinCleanupRef.current = null;
  };

  useEffect(() => () => {
    stopPortalCenterSync();
    const center = portalCenterAnimRef.current;
    const flip = layoutFlipAnimRef.current;
    portalCenterAnimRef.current = null;
    layoutFlipAnimRef.current = null;
    center?.cancel();
    flip?.cancel();
  }, []);

  const shouldCenterPortal = (height: number) => {
    // Center only at page top while the portal still fits the viewport.
    // Expanded+short (e.g. Site activity before atlas load) must KEEP center —
    // forcing transform none on open is the systemic jump-to-top. Once the
    // portal is taller than the viewport, or the page is scrolled, never center.
    if (layoutModeRef.current === 'nameOnly') return false;
    const scrolling = document.scrollingElement || document.documentElement;
    if (scrolling.scrollTop > 1) return false;
    return height < window.innerHeight - 8;
  };

  const applyPortalCenterForHeight = (portal: HTMLElement, height: number) => {
    if (!shouldCenterPortal(height)) {
      portal.style.transform = 'none';
      return 0;
    }
    const y = computeCollapsedCenterY(portal, height);
    portal.style.transform = y === 0 ? 'none' : `translateY(${y}px)`;
    return y;
  };

  /** Drop translateY without a visual jump: fold the offset into scrollTop.
   *  translateY(+y) shifts the portal down; clearing it shifts visual up by y.
   *  Compensate by decreasing scrollTop (content moves down in the viewport).
   *  When scrollTop is already 0, fold cannot preserve — caller must ease/sync Y. */
  const clearPortalCenterPreservingView = (
    portal: HTMLElement,
    scrolling: Element,
    scrollBefore: number
  ) => {
    const y = readTranslateY(portal);
    portal.style.transform = 'none';
    if (Math.abs(y) > 0.5) {
      scrolling.scrollTop = Math.max(0, scrollBefore - y);
    }
    return scrolling.scrollTop;
  };

  const onPortalHeightAnimate = useCallback((info: DisclosureHeightAnimateInfo) => {
    if (layoutModeRef.current === 'nameOnly') return;
    const portal = portalRef.current;
    if (!portal) return;
    stopPortalCenterSync();
    portalCenterAnimRef.current?.cancel();
    portalCenterAnimRef.current = null;

    const flags = openFlagsRef.current;
    const openCount = [flags.news, flags.browse, flags.activity].filter(Boolean).length;
    const closingLast = !info.next && openCount <= 1;
    const shouldTrack = info.next || closingLast;
    if (!shouldTrack) return;

    portal.dataset.measuredLayout = '';

    const scrolling = document.scrollingElement || document.documentElement;
    let scrollBefore = scrolling.scrollTop;
    const pageScrolled = scrollBefore > 1;

    const pinScrollForDuration = (pinnedScroll: number, duration: number, onDone: () => void) => {
      const started = performance.now();
      let pinning = true;
      const input = new AbortController();
      const releasePin = () => {
        pinning = false;
        input.abort();
      };
      const releaseForKey = (event: KeyboardEvent) => {
        if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) return;
        if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
        releasePin();
      };
      // Preserve the viewport against automatic focus/anchoring shifts, then
      // yield immediately when the user scrolls or interacts with the page.
      window.addEventListener('wheel', releasePin, { passive: true, signal: input.signal });
      window.addEventListener('touchmove', releasePin, { passive: true, signal: input.signal });
      window.addEventListener('pointerdown', releasePin, { passive: true, signal: input.signal });
      window.addEventListener('keydown', releaseForKey, { signal: input.signal });
      portalScrollPinCleanupRef.current = () => input.abort();
      const pin = () => {
        if (pinning && Math.abs(scrolling.scrollTop - pinnedScroll) > 0.5) {
          scrolling.scrollTop = pinnedScroll;
        }
        if (performance.now() - started < duration + 48) {
          portalCenterRafRef.current = requestAnimationFrame(pin);
          return;
        }
        portalCenterRafRef.current = null;
        portalScrollPinCleanupRef.current?.();
        portalScrollPinCleanupRef.current = null;
        onDone();
      };
      portalCenterRafRef.current = requestAnimationFrame(pin);
    };

    const settleOpen = () => {
      const el = portalRef.current;
      stopPortalCenterSync();
      portalCenterAnimRef.current = null;
      if (!el) return;
      if (layoutModeRef.current !== 'nameOnly') {
        const needsMode = layoutModeRef.current !== 'expanded';
        layoutModeRef.current = 'expanded';
        if (needsMode) setLayoutMode('expanded');
      }
      applyPortalCenterForHeight(el, el.getBoundingClientRect().height);
      if (el.dataset.measuredLayout === '') delete el.dataset.measuredLayout;
    };

    const settleClose = () => {
      const el = portalRef.current;
      stopPortalCenterSync();
      portalCenterAnimRef.current = null;
      if (!el) return;
      if (layoutModeRef.current !== 'nameOnly') {
        const needsMode = layoutModeRef.current !== 'collapsed';
        layoutModeRef.current = 'collapsed';
        if (needsMode) setLayoutMode('collapsed');
      }
      applyPortalCenterForHeight(el, el.getBoundingClientRect().height);
      if (el.dataset.measuredLayout === '') delete el.dataset.measuredLayout;
    };

    const portalH0 = portal.getBoundingClientRect().height;
    const portalH1 = portalH0 - info.startHeight + info.endHeight;

    // Scrolled page: never fight the user. Fold any leftover center into scroll
    // (correct direction: scrollTop -= y) and pin while height WAAPI runs.
    if (pageScrolled) {
      scrollBefore = clearPortalCenterPreservingView(portal, scrolling, scrollBefore);
      if (info.reducedMotion || info.duration <= 0) {
        if (info.next) settleOpen();
        else settleClose();
        return;
      }
      pinScrollForDuration(scrolling.scrollTop, info.duration + 120, () => {
        if (info.next) settleOpen();
        else settleClose();
      });
      return;
    }

    // Landing (scrollTop ~ 0): on OPEN hold current center offset through the
    // height WAAPI so the portal grows downward and the clicked summary stays.
    // Settling then applies shouldCenter for the final height. On CLOSE, sync Y
    // with height to ease back to the landing center.
    const currentY = readTranslateY(portal);
    const layoutTop = portal.getBoundingClientRect().top - currentY;
    const yForHeight = (h: number) => {
      const desiredTop = Math.max(0, (window.innerHeight - h) / 2);
      return Math.max(0, desiredTop - layoutTop);
    };

    if (info.reducedMotion || info.duration <= 0 || !portal.animate) {
      applyPortalCenterForHeight(portal, portalH1);
      if (info.next) settleOpen();
      else settleClose();
      return;
    }

    const steps = 16;
    const keyframes: Keyframe[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const progress = i / steps;
      const h = portalH0 + (portalH1 - portalH0) * progress;
      // Open: hold Y so portal grows downward (summary stays). Close: track center.
      const y = info.next ? currentY : yForHeight(h);
      keyframes.push({
        offset: progress,
        transform: y === 0 ? 'translateY(0px)' : `translateY(${y}px)`
      });
    }

    const anim = portal.animate(keyframes, {
      duration: info.duration,
      easing: info.easing,
      fill: 'forwards'
    });
    portalCenterAnimRef.current = anim;
    // Do NOT pin scrollTop to 0. That fights focus/scroll-anchoring and forces
    // the systemic scrollTop->0 jump-to-top on every landing portal open.
    const finish = () => {
      if (portalCenterAnimRef.current !== anim) return;
      stopPortalCenterSync();
      const el = portalRef.current;
      anim.cancel();
      portalCenterAnimRef.current = null;
      if (!el) {
        if (info.next) settleOpen();
        else settleClose();
        return;
      }
      if (!info.next) {
        applyPortalCenterForHeight(el, portalH1);
        settleClose();
        return;
      }
      const heldY = readTranslateY(el);
      const targetY = shouldCenterPortal(portalH1) ? yForHeight(portalH1) : 0;
      // After holding center through the height WAAPI, ease to the final Y
      // (0 when tall, recentered when still short). Never snap transform none.
      if (
        Math.abs(heldY - targetY) > 0.5 &&
        !info.reducedMotion &&
        typeof el.animate === 'function'
      ) {
        const release = el.animate(
          [
            { transform: `translateY(${heldY}px)` },
            { transform: targetY === 0 ? 'translateY(0px)' : `translateY(${targetY}px)` }
          ],
          { duration: Math.min(320, info.duration), easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' }
        );
        portalCenterAnimRef.current = release;
        const done = () => {
          if (portalCenterAnimRef.current !== release) return;
          applyPortalCenterForHeight(el, portalH1);
          release.cancel();
          portalCenterAnimRef.current = null;
          settleOpen();
        };
        release.onfinish = done;
        release.oncancel = () => {
          if (portalCenterAnimRef.current === release) portalCenterAnimRef.current = null;
        };
        return;
      }
      applyPortalCenterForHeight(el, portalH1);
      settleOpen();
    };
    anim.onfinish = finish;
    anim.oncancel = () => {
      if (portalCenterAnimRef.current === anim) portalCenterAnimRef.current = null;
    };
  }, []);

  const commitNewsOpen = (open: boolean) => {
    setNewsOpen(open);
    // Native paper disclosures retain manual state until the whole feed closes.
    if (!open) {
      setUpdatesView('compact');
      setAcceptanceResetKey((key) => key + 1);
    }
  };
  const newsDisclosure = useAnimatedDisclosure(newsOpen, commitNewsOpen, { onHeightAnimate: onPortalHeightAnimate });
  const changeNewsOpen = newsDisclosure.change;
  const browseDisclosure = useAnimatedDisclosure(browseOpen, setBrowseOpen, { onHeightAnimate: onPortalHeightAnimate });
  const changeBrowseOpen = browseDisclosure.change;
  const activityDisclosure = useAnimatedDisclosure(activityOpen, setActivityOpen, { onHeightAnimate: onPortalHeightAnimate });
  const changeActivityOpen = activityDisclosure.change;

  const applyLayoutMode = (next: 'expanded' | 'collapsed' | 'nameOnly') => {
    if (next === layoutMode) return;
    // Collapsed/expanded share top-anchored shell geometry; only nameOnly recenters via place-items.
    // Collapsed vertical center is an animatable translateY synced with disclosure height.
    const needsFlip = layoutMode === 'nameOnly' || next === 'nameOnly';
    layoutFlipFromRef.current = needsFlip
      ? (portalRef.current?.getBoundingClientRect() ?? null)
      : null;
    setLayoutMode(next);
  };

  const collapseAllSections = () => {
    changeBrowseOpen(false);
    changeNewsOpen(false);
    changeActivityOpen(false);
  };
  // layoutMode collapsed/expanded is settled by onPortalHeightAnimate after height WAAPI
  // so React class flips do not contend with the first animation frames. Fallback for
  // non-animated state changes (e.g. reduced-motion already settled inside the callback).
  useEffect(() => {
    if (layoutMode === 'nameOnly') return;
    if (portalCenterAnimRef.current) return;
    // Height pin / WAAPI still running: do not flip collapsed class mid-flight.
    const portal = portalRef.current;
    if (portal?.querySelector("details[data-animated-disclosure][style*='height']")) return;
    const next = allSectionsClosed ? 'collapsed' : 'expanded';
    if (next === layoutMode) return;
    applyLayoutMode(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional: only react to section open state
  }, [allSectionsClosed]);

  // Resting center (collapsed) + FLIP only when entering/leaving nameOnly (place-items cannot interpolate).
  useLayoutEffect(() => {
    const el = portalRef.current;
    // Resolve parent padding at its destination before reading any geometry.
    // Otherwise its CSS transition keeps moving the FLIP's final landing point.
    if (el) {
      el.dataset.measuredLayout = '';
      el.dataset.layoutReady = '';
    }
    const from = layoutFlipFromRef.current;
    layoutFlipFromRef.current = null;
    layoutFlipAnimRef.current?.cancel();
    layoutFlipAnimRef.current = null;
    const releaseMeasured = () => {
      if (el?.dataset.measuredLayout === "") delete el.dataset.measuredLayout;
    };
    if (!el) return;

    // Do not fight a disclosure-synced center animation mid-flight.
    if (!portalCenterAnimRef.current) {
      if (layoutMode === 'collapsed' || layoutMode === 'expanded') {
        applyPortalCenterForHeight(el, el.getBoundingClientRect().height);
      } else {
        el.style.transform = '';
      }
    }

    if (!from) {
      releaseMeasured();
      return;
    }
    el.dataset.measuredLayout = "";
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      releaseMeasured();
      return;
    }
    const to = el.getBoundingClientRect();
    const dx = from.left - to.left;
    const dy = from.top - to.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
      releaseMeasured();
      return;
    }
    const finalTransform = getComputedStyle(el).transform;
    const endTransform = finalTransform === "none" ? "translate(0px, 0px)" : finalTransform;
    const startTransform =
      endTransform === "translate(0px, 0px)"
        ? `translate(${dx}px, ${dy}px)`
        : `translate(${dx}px, ${dy}px) ${endTransform}`;
    const anim = el.animate(
      [{ transform: startTransform }, { transform: endTransform }],
      { duration: DISCLOSURE_HEIGHT_MS, easing: DISCLOSURE_HEIGHT_EASE, fill: "none" }
    );
    layoutFlipAnimRef.current = anim;
    const releaseFlip = () => {
      if (layoutFlipAnimRef.current !== anim) return;
      layoutFlipAnimRef.current = null;
      releaseMeasured();
    };
    anim.onfinish = releaseFlip;
    anim.oncancel = releaseFlip;
  }, [layoutMode]);

  // Warm the closed preview state after first paint, without mounting images.
  useEffect(() => {
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;
    const warm = () => {
      // After first paint idle: keep Latest Updates ready so restore/open is snappy.
      setAcceptanceWarm(true);
    };
    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(warm, { timeout: 1800 });
    } else {
      timeoutHandle = window.setTimeout(warm, 500);
    }
    return () => {
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) window.clearTimeout(timeoutHandle);
    };
  }, []);

  // Keep closed previews ready while the user switches to the name-only view.
  useEffect(() => {
    if (layoutMode !== 'nameOnly') return;
    setAcceptanceWarm(true);
  }, [layoutMode]);

  useEffect(() => {
    if (newsOpen) setAcceptanceWarm(true);
  }, [newsOpen]);


  // Recenter only while collapsed-at-top. Cube face turns, atlas load, and other
  // portal height changes must NOT apply translateY when expanded or scrolled.
  useEffect(() => {
    const recenter = () => {
      if (layoutModeRef.current === 'nameOnly') return;
      if (portalCenterAnimRef.current) return;
      const el = portalRef.current;
      if (!el) return;
      // Disclosure height pin / WAAPI sets will-change:height while open/close runs.
      if (el.querySelector("details[data-animated-disclosure][style*='height']")) return;
      const scrolling = document.scrollingElement || document.documentElement;
      const scrollBefore = scrolling.scrollTop;
      const yBefore = readTranslateY(el);
      const height = el.getBoundingClientRect().height;
      const centering = shouldCenterPortal(height);
      applyPortalCenterForHeight(el, height);
      // If a stale centering transform was cleared (e.g. cube reflow while expanded),
      // fold it into scrollTop so the viewport does not yank.
      if (!centering && Math.abs(yBefore) > 0.5) {
        // Same fold direction as clearPortalCenterPreservingView (scrollTop -= y).
        scrolling.scrollTop = Math.max(0, scrollBefore - yBefore);
      }
    };
    let roRaf = 0;
    const scheduleRecenter = () => {
      if (roRaf) return;
      roRaf = requestAnimationFrame(() => {
        roRaf = 0;
        recenter();
      });
    };
    window.addEventListener('resize', scheduleRecenter, { passive: true });
    const el = portalRef.current;
    let ro: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      // Coalesce RO + resize to one rAF — height WAAPI / cube stage fire many
      // observations per frame and were causing layout thrash during expands.
      ro = new ResizeObserver(scheduleRecenter);
      ro.observe(el);
    }
    return () => {
      window.removeEventListener('resize', scheduleRecenter);
      if (roRaf) cancelAnimationFrame(roRaf);
      ro?.disconnect();
    };
  }, []);

  const cyclePortalLayout = () => {
    if (layoutMode === 'expanded' || !allSectionsClosed) {
      collapseAllSections();
      applyLayoutMode('collapsed');
      return;
    }
    if (layoutMode === 'collapsed') {
      applyLayoutMode('nameOnly');
      return;
    }
    // nameOnly -> folded (never back to full expand via this click)
    collapseAllSections();
    applyLayoutMode('collapsed');
  };
  const portalLayoutLabel =
    layoutMode === 'nameOnly'
      ? sectionToggleLabels[language].restoreFolded
      : layoutMode === 'collapsed'
        ? sectionToggleLabels[language].foldExtreme
        : sectionToggleLabels[language].collapse;
  const portalClassName = [
    'wiki-portal',
    layoutMode === 'collapsed' ? 'wiki-portal-collapsed' : '',
    layoutMode === 'nameOnly' ? 'wiki-portal-name-only' : ''
  ].filter(Boolean).join(' ');
  const recentUpdates = useMemo(
    () => getRecentSiteUpdates(language, new Date(updatesAsOfDate)),
    [language, updatesAsOfDate]
  );
  const latestUpdate = recentUpdates[0];
  const latestAcceptance = useMemo(
    () => recentUpdates.find((item) => item.papers?.length),
    [recentUpdates]
  );

  useEffect(() => {
    const refresh = () => setUpdatesAsOfDate(new Date().toISOString());
    refresh();
    const timer = window.setInterval(refresh, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  }, [language]);

  // One request serves keyboard, touch and pointer entry, including rapid
  // open/close. A failed attempt can be retried from the existing status row.
  const directoryRequest = useRef<Promise<PortalSection[]> | null>(null);
  const reloadDirectory = useCallback(() => {
    if (directoryRequest.current) return;
    setDirectoryStatus('loading');
    const pending = fetchPortalDirectory();
    directoryRequest.current = pending;
    pending.then(payload => {
      setDirectorySections(payload);
      setDirectoryStatus('ready');
    }, () => {
      directoryRequest.current = null;
      setDirectoryStatus('error');
    });
  }, []);

  useEffect(() => {
    if (browseOpen && directoryStatus === 'idle') reloadDirectory();
  }, [browseOpen, directoryStatus, reloadDirectory]);

  useEffect(() => {
    try {
      const savedView = window.localStorage.getItem('xinbaopedia-browse-view');
      if (savedView === 'list' || savedView === 'cube') setBrowseView(savedView);
      const savedPinnedFace = window.localStorage.getItem('xinbaopedia-cube-pinned-face') as CubeFace | null;
      if (savedView === 'cube' && savedPinnedFace && cubeFaceNames.includes(savedPinnedFace)) {
        setPinnedCubeFace(savedPinnedFace);
        setActiveCubeFace(savedPinnedFace);
      }
    } catch {
      // Storage can be unavailable in privacy-restricted browsing contexts.
    }
  }, []);

  useEffect(() => () => {
    if (cubeHoverIntentRef.current !== null) window.clearTimeout(cubeHoverIntentRef.current);
    if (dragFrameRef.current !== null) cancelAnimationFrame(dragFrameRef.current);
  }, []);

  // A restored or already open face may never emit transitionend. Only wait
  // for the grid's own live turn, and ignore completions from previous views.
  useLayoutEffect(() => {
    const grid = cubeGridRef.current;
    if (!activeCubeFace || !grid || !browseOpen) {
      setCubeFaceSettled(false);
      return;
    }
    const turn = grid.getAnimations().find(animation =>
      'transitionProperty' in animation && animation.transitionProperty === 'transform'
    );
    if (!turn) {
      setCubeFaceSettled(true);
      return;
    }
    setCubeFaceSettled(false);
    let current = true;
    const settle = () => { if (current) setCubeFaceSettled(true); };
    void turn.finished.then(settle, settle);
    return () => { current = false; };
  }, [activeCubeFace, browseOpen]);

  useLayoutEffect(() => {
    const face = focusCubeRef.current;
    if (!face || (activeCubeFace && !cubeFaceSettled)) return;
    const selector = activeCubeFace ? `[data-cube-face="${face}"] a` : `[data-cube-hover-face="${face}"]`;
    cubeGridRef.current?.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
    focusCubeRef.current = null;
  }, [activeCubeFace, cubeFaceSettled]);

  const clearCubeHoverIntent = () => {
    if (cubeHoverIntentRef.current === null) return;
    window.clearTimeout(cubeHoverIntentRef.current);
    cubeHoverIntentRef.current = null;
  };

  const scheduleCubeFace = (face: CubeFace) => {
    clearCubeHoverIntent();
    if (suppressHoverRef.current || pinnedCubeFace || activeCubeFace) return;
    cubeHoverIntentRef.current = window.setTimeout(() => {
      setActiveCubeFace(face);
      cubeHoverIntentRef.current = null;
    }, cubeHoverIntentMs);
  };

  const selectBrowseView = (nextView: BrowseView) => {
    clearCubeHoverIntent();
    resetTouchCubeGesture();
    suppressHoverRef.current = false;
    focusCubeRef.current = null;
    const stage = cubeStageRef.current;
    const updateView = () => {
      setBrowseView(nextView);
      setActiveCubeFace(null);
      setPinnedCubeFace(null);
      setTouchCubeAngle('front');
    };
    if (stage && nextView !== browseView) {
      // Resolve the destination scene before measuring, without inheriting
      // hundreds of competing auto-size transitions from the list layout.
      stage.dataset.viewSwitching = '';
      browseDisclosure.resize(updateView);
      delete stage.dataset.viewSwitching;
    } else updateView();
    try {
      window.localStorage.setItem('xinbaopedia-browse-view', nextView);
      window.localStorage.removeItem('xinbaopedia-cube-pinned-face');
    } catch {
      // The view remains usable for this session when persistence is unavailable.
    }
  };

  const resetTouchCubeGesture = () => {
    touchCubeGestureRef.current = null;
    if (dragFrameRef.current !== null) cancelAnimationFrame(dragFrameRef.current);
    dragFrameRef.current = null;
    cubeStageRef.current?.removeAttribute('data-touch-cube-dragging');
    cubeGridRef.current?.style.removeProperty('--portal-touch-drag-y');
  };

  const returnToInitialCube = () => {
    // Restoring the cube under a stationary mouse must not reopen a face.
    suppressHoverRef.current = true;
    if (cubeStageRef.current?.contains(document.activeElement)) focusCubeRef.current = activeCubeFace;
    clearCubeHoverIntent();
    resetTouchCubeGesture();
    setActiveCubeFace(null);
    setPinnedCubeFace(null);
    setTouchCubeAngle('front');
    try {
      window.localStorage.removeItem('xinbaopedia-cube-pinned-face');
    } catch {
      // Returning to the cube remains available without storage access.
    }
  };

  const togglePinnedCubeFace = (face: CubeFace) => {
    if (pinnedCubeFace === face) {
      returnToInitialCube();
      return;
    }
    clearCubeHoverIntent();
    setPinnedCubeFace(face);
    try {
      window.localStorage.setItem('xinbaopedia-cube-pinned-face', face);
    } catch {
      // Pinning still works for this session when persistence is unavailable.
    }
  };

  useEffect(() => {
    if (!activeCubeFace || !browseOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented &&
          (cubeStageRef.current?.contains(document.activeElement) || cubeStageRef.current?.matches(':hover'))) {
        returnToInitialCube();
      }
    };
    const returnToCube = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
      if (cubeStageRef.current?.contains(event.target as Node)) return;
      returnToInitialCube();
    };
    // A shorter reading face can move the stage edge past the stationary
    // mouse without firing pointerleave. Check the next real movement too.
    const outsideMove = (event: PointerEvent) => {
      const stage = cubeStageRef.current;
      if (event.pointerType === 'mouse' && stage && !stage.contains(event.target as Node) &&
          !stage.querySelector(':focus-visible')) {
        suppressHoverRef.current = true;
        setActiveCubeFace(null);
      }
    };
    if (!pinnedCubeFace) document.addEventListener('pointermove', outsideMove, { passive: true });
    document.addEventListener('pointerdown', returnToCube, true);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointermove', outsideMove);
      document.removeEventListener('pointerdown', returnToCube, true);
      document.removeEventListener('keydown', escape);
    };
  }, [activeCubeFace, browseOpen, pinnedCubeFace]);

  const isDirectPointer = (event: ReactPointerEvent) => event.pointerType === 'touch' || event.pointerType === 'pen';

  const beginTouchCubeGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    draggedCubeRef.current = false;
    if (!isDirectPointer(event) || !event.isPrimary || browseView !== 'cube') return;
    if ((event.target as HTMLElement).closest('button:not([data-cube-hover-face])')) return;
    if (activeCubeFace) {
      const targetPanel = (event.target as HTMLElement).closest<HTMLElement>('.wiki-portal-cube-panel');
      if (!targetPanel) returnToInitialCube();
      return;
    }
    // Native clicks open faces. Opening on pointerup can send the subsequent
    // click through to a newly exposed link.
    touchCubeGestureRef.current = {
      lastX: event.clientX,
      mode: 'pending',
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };
  };

  const moveTouchCubeGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = touchCubeGestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    gesture.lastX = event.clientX;
    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    if (gesture.mode === 'pending') {
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < touchCubeDragThresholdPx) return;
      draggedCubeRef.current = true;
      if (Math.abs(deltaY) > Math.abs(deltaX) * 1.1) {
        gesture.mode = 'scroll';
        return;
      }
      gesture.mode = 'rotate';
      if (event.isTrusted) event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.touchCubeDragging = '';
    }
    if (gesture.mode !== 'rotate') return;
    event.preventDefault();
    if (dragFrameRef.current !== null) return;
    dragFrameRef.current = requestAnimationFrame(() => {
      dragFrameRef.current = null;
      const degrees = Math.max(-15, Math.min(15, (gesture.lastX - gesture.startX) * .12));
      cubeGridRef.current?.style.setProperty('--portal-touch-drag-y', `${degrees}deg`);
    });
  };

  const finishTouchCubeGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = touchCubeGestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const deltaX = gesture.lastX - gesture.startX;
    if (gesture.mode === 'rotate' && Math.abs(deltaX) >= touchCubeSwipeThresholdPx) {
      const currentIndex = touchCubeAngles.indexOf(touchCubeAngle);
      const direction = deltaX < 0 ? 1 : -1;
      setTouchCubeAngle(touchCubeAngles[(currentIndex + direction + touchCubeAngles.length) % touchCubeAngles.length]);
    }
    resetTouchCubeGesture();
  };

  const renderPortalSectionContent = (section: PortalSection, headingId: string) => (
    <>
      <h3 id={headingId}>
        <span>{section.title[language]}</span>
      </h3>
      {section.groups.map((group) => (
        <div className="wiki-portal-group" inert={browseView === 'cube' && !activeCubeFace} key={group.label.en}>
          <p className="wiki-portal-group-label">{group.label[language]}</p>
          <ul>
            {group.links[language].map((item) => (
              <li key={item.href}>
                <WikiLink href={item.href} titleMorphSlug={item.slug} titleMorphDestTitle={item.title}>
                  {item.title}
                </WikiLink>
                {item.summary && <span>{item.summary}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );

  return (
    <article ref={portalRef} className={portalClassName} data-page-slug="Xinbao_Qiao">
      <section className="wiki-portal-hero" aria-labelledby="portal-title">
        <div className="wiki-portal-masthead">
          <div className="wiki-portal-brand">
            <div className="wiki-portal-name-wrap">
              <h1 className="wiki-portal-name" id="portal-title">
                <span
                  aria-hidden="true"
                  className="wiki-portal-name-logos"
                  onAnimationEnd={(event) => {
                    if (event.target !== event.currentTarget) return;
                    event.currentTarget.setAttribute('data-intro-done', '');
                  }}
                >
                  <span
                    className="wiki-portal-name-logo wiki-portal-name-logo-tinted"
                    style={{
                      '--portal-wordmark-mask': `url("${withBasePath('/site-logos/wordmark/xinbao-qiao-charcoal.webp')}")`
                    } as CSSProperties}
                  />
                </span>
                <span className="wiki-portal-name-text">Xinbao Qiao</span>
              </h1>
              <button
                type="button"
                aria-controls="portal-news portal-activity portal-directory"
                aria-expanded={layoutMode === 'expanded'}
                aria-label={portalLayoutLabel}
                className="wiki-portal-name-button"
                onClick={cyclePortalLayout}
              />
            </div>
          </div>
        </div>
        {navigation.length > 0 && (
          <nav className="wiki-portal-primary" aria-label={language === 'zh' ? '主导航' : 'Main navigation'}>
            {navigation.map(item => (
              <WikiLink primary key={item.slug} href={withBasePath(item.href[language])}>{item.label[language]}</WikiLink>
            ))}
          </nav>
        )}
        <div className="wiki-portal-search">
          <WikiSearch
            language={language}
            onLanguageChange={setLanguage}
            variant="portal"
          />
        </div>
      </section>

      <div className="wiki-portal-disclosures">
        <details
          className="wiki-portal-news wiki-portal-timeline"
          data-updates-view={updatesView}
          id="portal-news"
          ref={newsDisclosure.ref}
          data-animated-disclosure=""
          onToggle={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.currentTarget.open !== newsOpen) changeNewsOpen(event.currentTarget.open);
          }}
          open={newsOpen}
        >
          <summary
            onMouseDown={(event) => {
              // Block native focus-scroll before click; otherwise opening a
              // below-fold summary yanks scrollTop (systemic jump).
              event.preventDefault();
            }}
            onClick={(event) => {
            event.preventDefault();
            // Keyboard activation (detail===0): keep focus for a11y.
            // Pointer clicks must NOT focus — that left the sticky focus box.
            if (event.detail === 0) {
              (event.currentTarget as HTMLElement).focus({ preventScroll: true });
            }
            newsDisclosure.toggle();
          }}>
            <span className="wiki-portal-timeline-heading">
              <strong>
                <span className="wiki-portal-long-title">{updateLabels[language].title}</span>
                {language === 'en' && <span className="wiki-portal-short-title">Updates</span>}
              </strong>
              <em>{recentUpdates.length} {language === 'zh' ? '条动态' : 'updates'}</em>
            </span>
            {latestUpdate && <span className="wiki-portal-news-preview">
              <time dateTime={latestUpdate.dateTime}>{latestUpdate.date}</time>
              <span>
                <b>{latestUpdate.headline ?? latestUpdate.title}</b>
                {latestUpdate.detail && <small>{latestUpdate.detail}</small>}
              </span>
            </span>}
          </summary>
          <div className="wiki-portal-view-switcher wiki-portal-updates-view-switcher" role="group" aria-label={updatesViewLabels[language].group}>
            <SlidingSelection>
              {(['compact', 'detailed'] as const).map((view) => (
                <button
                  aria-controls="portal-updates-window"
                  aria-pressed={updatesView === view}
                  className={updatesView === view ? 'is-active' : undefined}
                  key={view}
                  onClick={() => setUpdatesView(view)}
                  type="button"
                >
                  {updatesViewLabels[language][view]}
                </button>
              ))}
            </SlidingSelection>
          </div>
          <div
            aria-label={updateLabels[language].window}
            className="wiki-portal-updates-window"
            id="portal-updates-window"
            role="region"
          >
            <ol className="wiki-portal-news-list">
              {recentUpdates.map((item) => {
                const headline = item.headline ?? item.title;
                // Translated headlines change on a language switch. Keep the same
                // paper batch mounted so open rows and carousel positions survive.
                const identity = item.papers?.map(paper => paper.slug).join(',') ?? item.title;
                const announcement = <WikiLink href={withBasePath(item.href)} titleMorphSlug={wikiSlugFromHref(item.href)} titleMorphDestTitle={item.title}>{headline}</WikiLink>;
                return (
                  <li key={`${item.dateTime}-${identity}`}>
                    <time dateTime={item.dateTime}>{item.date}</time>
                    <div>
                      {(newsOpen || acceptanceWarm) && item.papers
                        ? <PaperAcceptancePreview
                            key={acceptanceResetKey}
                            papers={item.papers}
                            acceptanceLinks={item.acceptanceLinks}
                            language={language}
                            defaultOpen={item === latestAcceptance}
                            view={updatesView}
                            highlights={paperHighlights}
                            visible={newsOpen}
                            announcement={announcement}
                            announcementHasTitle={item.papers.length === 1 && headline.includes(item.papers[0].title)}
                          />
                        : announcement}
                      {!item.papers && item.detail && <p><ProfileLink language={language} text={item.detail} /></p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </details>

        <details
          aria-busy={directoryStatus === 'loading' ? true : undefined}
          className="wiki-portal-directory"
          data-directory-status={directoryStatus}
          id="portal-directory"
          ref={browseDisclosure.ref}
          data-animated-disclosure=""
          onToggle={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.currentTarget.open !== browseOpen) changeBrowseOpen(event.currentTarget.open);
          }}
          open={browseOpen}
        >
          <summary
            onFocus={reloadDirectory}
            onPointerEnter={reloadDirectory}
            onPointerDown={reloadDirectory}
            onMouseDown={(event) => {
              event.preventDefault();
            }}
            onClick={(event) => {
            event.preventDefault();
            if (event.detail === 0) {
              (event.currentTarget as HTMLElement).focus({ preventScroll: true });
            }
            browseDisclosure.toggle();
          }}>
            <span>
              <b className="wiki-portal-long-title">{browseLabels[language]}</b>
              <b className="wiki-portal-short-title">{language === 'zh' ? '目录' : 'Browse'}</b>
            </span>
          </summary>
          <div className="wiki-portal-view-switcher" role="group" aria-label={browseViewLabels[language].group}>
            <SlidingSelection>
              {(['list', 'cube'] as const).map((view) => (
                <button
                  aria-pressed={browseView === view}
                  className={browseView === view ? 'is-active' : undefined}
                  key={view}
                  onClick={() => selectBrowseView(view)}
                  type="button"
                >
                  {browseViewLabels[language][view]}
                </button>
              ))}
            </SlidingSelection>
          </div>
          {directoryStatus !== 'ready' ? (
            <div className="wiki-portal-directory-status-row">
              <p aria-live="polite" className="wiki-portal-directory-status" role="status">
                {browseStatusLabels[language][directoryStatus === 'error' ? 'error' : 'loading']}
              </p>
              {directoryStatus === 'error' ? (
                <button className="wiki-portal-directory-retry" onClick={reloadDirectory} type="button">
                  {browseStatusLabels[language].retry}
                </button>
              ) : null}
            </div>
          ) : null}
          <div
            className={'wiki-portal-cube-stage wiki-portal-cube-stage-' + browseView}
            data-active-face={browseView === 'cube' ? activeCubeFace ?? undefined : undefined}
            data-face-settled={browseView === 'cube' && activeCubeFace && cubeFaceSettled ? '' : undefined}
            data-touch-cube-angle={browseView === 'cube' ? touchCubeAngle : undefined}
            onBlurCapture={(event) => {
              if (!pinnedCubeFace && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
                clearCubeHoverIntent();
                setActiveCubeFace(null);
              }
            }}
            onFocusCapture={clearCubeHoverIntent}
            onPointerCancel={resetTouchCubeGesture}
            onPointerDown={beginTouchCubeGesture}
            onPointerLeave={(event) => {
              if (isDirectPointer(event)) return;
              clearCubeHoverIntent();
              suppressHoverRef.current = false;
              if (!pinnedCubeFace && !event.currentTarget.querySelector(':focus-visible')) setActiveCubeFace(null);
            }}
            onPointerMove={(event) => {
              if (event.pointerType === 'mouse' && suppressHoverRef.current) {
                suppressHoverRef.current = false;
                const face = (event.target as HTMLElement).dataset.cubeHoverFace as CubeFace | undefined;
                if (face) scheduleCubeFace(face);
              }
              moveTouchCubeGesture(event);
            }}
            onPointerUp={finishTouchCubeGesture}
            ref={cubeStageRef}
          >
            <div
              className={'wiki-portal-grid wiki-portal-grid-' + browseView}
              data-active-face={activeCubeFace ?? undefined}
              data-browse-view={browseView}
              data-face-settled={cubeFaceSettled ? '' : undefined}
              data-pinned-face={pinnedCubeFace ?? undefined}
              data-touch-cube-angle={touchCubeAngle}
              ref={cubeGridRef}
            >
              {directorySections.map((section, sectionIndex) => {
                const sectionId = `portal-${section.title.en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                const cubeFace = cubeFaceNames[sectionIndex];
                return (
                  <section
                    className={'wiki-portal-block wiki-portal-cube-panel wiki-portal-cube-face-' + cubeFace}
                    aria-labelledby={sectionId}
                    data-cube-face={cubeFace}
                    inert={browseView === 'cube' && !!activeCubeFace && cubeFace !== activeCubeFace}
                    key={section.title.en}
                  >
                    {renderPortalSectionContent(section, sectionId)}
                    {browseView === 'cube' && !activeCubeFace && (
                      <button
                        aria-labelledby={sectionId}
                        className="wiki-portal-cube-hover-zone"
                        data-cube-hover-face={cubeFace}
                        onPointerEnter={(event) => {
                          if (event.pointerType === 'mouse') scheduleCubeFace(cubeFace);
                        }}
                        onPointerLeave={clearCubeHoverIntent}
                        onClick={(event) => {
                          clearCubeHoverIntent();
                          if (event.detail && draggedCubeRef.current) return;
                          if (event.detail === 0) focusCubeRef.current = cubeFace;
                          setActiveCubeFace(cubeFace);
                        }}
                        type="button"
                      />
                    )}
                  </section>
                );
              })}
            </div>
            {browseView === 'cube' && !activeCubeFace && (
              <SlidingSelection className="wiki-portal-cube-touch-angles wiki-sliding-selection-dots" role="group" aria-label={language === 'zh' ? '魔方观察角度' : 'Cube viewing angle'}>
                {touchCubeAngles.map((angle) => (
                  <button
                    aria-label={language === 'zh' ? `切换至${angle === 'top' ? '上方' : angle === 'front' ? '正面' : '右侧'}视角` : `Switch to ${angle} view`}
                    aria-pressed={touchCubeAngle === angle}
                    key={angle}
                    onClick={() => setTouchCubeAngle(angle)}
                    type="button"
                  />
                ))}
              </SlidingSelection>
            )}
            {browseView === 'cube' && activeCubeFace && (
              <button
                aria-label={cubeReturnLabels[language].ariaLabel}
                className="wiki-portal-cube-touch-return"
                onClick={returnToInitialCube}
                type="button"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M10 6 4 12l6 6M4 12h10.5a5.5 5.5 0 0 1 5.5 5.5V19" />
                </svg>
                <span>{cubeReturnLabels[language].label}</span>
              </button>
            )}
            {browseView === 'cube' && activeCubeFace && cubeFaceSettled && (
              <button
                aria-label={pinnedCubeFace === activeCubeFace ? cubePinLabels[language].unpin : cubePinLabels[language].pin}
                aria-pressed={pinnedCubeFace === activeCubeFace}
                className="wiki-portal-cube-pin"
                title={pinnedCubeFace === activeCubeFace ? cubePinLabels[language].unpin : cubePinLabels[language].pin}
                data-cube-face={activeCubeFace}
                onClick={() => togglePinnedCubeFace(activeCubeFace)}
                type="button"
              >
                <svg aria-hidden="true" className="wiki-portal-cube-pin-icon" viewBox="0 0 32 40">
                  <ellipse className="wiki-portal-cube-pin-head" cx="16" cy="7" rx="10" ry="4" />
                  <path className="wiki-portal-cube-pin-body" d="M8 8h16l-4.5 11h-7Z" />
                  <ellipse className="wiki-portal-cube-pin-collar" cx="16" cy="19" rx="5" ry="2.2" />
                  <path className="wiki-portal-cube-pin-needle" d="M16 20v15" />
                  <ellipse className="wiki-portal-cube-pin-highlight" cx="13" cy="5.8" rx="3.2" ry="1.2" />
                </svg>
              </button>
            )}
          </div>
        </details>
        <VisitorAtlasDisclosure
          language={language}
          onOpenChange={changeActivityOpen}
          open={activityOpen}
          detailsRef={activityDisclosure.ref}
          priorityPrefetch={layoutMode === 'nameOnly'}
        />
      </div>
      <HomeScrollIntro language={language} withBasePath={withBasePath} />
    </article>
  );
}
