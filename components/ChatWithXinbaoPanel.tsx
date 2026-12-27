'use client';

import { ProfileLink } from '@/components/ProfileLink';
import { type ComponentProps, type ComponentType, lazy, Suspense, FormEvent, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WikiHrefLink } from '@/components/WikiHrefLink';
import { createPortal } from 'react-dom';
import {
  alignArrivedSuggestion,
  canFlushComposerPredict,
  contextTurnsForPredict,
  normalizeComposerPredictDraft,
  trimComposerSuggestion
} from '@/lib/chat-composer-predict';

type Language = 'en' | 'zh';
type MessageRole = 'user' | 'assistant';
export type ChatSource = {
  number: number;
  chunkId: string;
  slug: string;
  title: string;
  section: string;
  href: string;
};
type Message = { role: MessageRole; content: string; sources?: ChatSource[]; followUpSlugs?: string[]; followUpFocus?: string };
type RetryRequest = { message: string; language: Language };
type QuickPrompt = { id: string; message: string };

type Props = {
  language: Language;
  onClose: () => void;
  open: boolean;
  restoreRequest: number;
};

const MAX_INPUT_LENGTH = 1000;
// Retrieval and transport also take time around the 45-second provider budget.
const CLIENT_REQUEST_TIMEOUT_MS = 55_000;

const copy = {
  en: {
    close: 'Close',
    minimize: 'Minimize',
    restore: 'Restore Ask Xinbaopedia',
    newChat: 'New chat',
    title: 'Ask Xinbaopedia',
    intro: 'Example questions',
    privacy: 'Keep personal details private.',
    copy: 'Copy answer',
    copied: 'Copied',
    copyFailed: 'Select the answer to copy it.',
    cite: 'Source',
    askAbout: 'Follow up',
    about: (title: string) => `Regarding ${title}, `,
    paper: (title: string) => `What did the paper “${title}” find?`,
    insert: 'Insert question',
    followUp: 'Ask about a topic…',
    greeting: 'AI answers draw on public pages about Xinbao Qiao.',
    quickPrompts: [
      { id: 'research', message: 'What are Xinbao’s research interests?' },
      { id: 'papers', message: 'Which papers should I start with?' },
      { id: 'projects', message: 'What projects has Xinbao worked on?' },
      { id: 'contact', message: 'How can I contact Xinbao?' }
    ] as QuickPrompt[],
    quickPromptsLabel: 'Quick starts',
    inputLabel: 'Ask a question',
    placeholder: 'Ask a question…',
    send: 'Send',
    cancel: 'Cancel',
    retry: 'Retry',
    sources: 'Sources',
    genericError: 'Xinbao AI is temporarily unavailable. Please try again later.',
    networkError: 'Network connection failed. Check your connection and retry.',
    timeoutError: 'The answer took too long. Please retry.',
    cancelledError: 'Cancelled. This question may still count toward today’s limit.',
    quotaExhausted: 'Daily limit reached. Please come back tomorrow.',
    retryAfter: (seconds: number) => `Please wait ${seconds}s before trying again.`,
    typing: 'Preparing an answer…',
    quotaUnknown: '10 messages/day',
    quota: (remaining: number, limit: number) => `${remaining}/${limit} left today`,
    empty: 'Please enter a question.',
    tooLong: `Please keep the message within ${MAX_INPUT_LENGTH} characters.`,
    acceptSuggestionHint: 'Tab to accept',
    acceptSuggestion: 'Accept'
  },
  zh: {
    close: '关闭',
    minimize: '最小化',
    restore: '恢复站内问答',
    newChat: '新对话',
    title: '站内问答',
    intro: '提问示例',
    privacy: '请勿输入敏感个人信息。',
    copy: '复制回答',
    copied: '已复制',
    copyFailed: '请选中回答后复制。',
    cite: '来源',
    askAbout: '就此追问',
    about: (title: string) => `关于${/^[A-Za-z]/.test(title) ? ' ' : ''}${title}，`,
    paper: (title: string) => `《${title}》的主要发现是什么？`,
    insert: '填入问题',
    followUp: '输入论文名或研究主题…',
    greeting: 'AI 根据本站公开资料回答有关乔鑫宝的问题。',
    quickPrompts: [
      { id: 'research', message: '乔鑫宝的研究方向是什么？' },
      { id: 'papers', message: '有哪些代表性论文可以先看？' },
      { id: 'projects', message: '乔鑫宝做过哪些项目？' },
      { id: 'contact', message: '怎么联系乔鑫宝？' }
    ] as QuickPrompt[],
    quickPromptsLabel: '快捷提问',
    inputLabel: '输入问题',
    placeholder: '输入问题…',
    send: '发送',
    cancel: '取消',
    retry: '重试',
    sources: '参考页面',
    genericError: 'Xinbao AI 暂时不可用，请稍后重试。',
    networkError: '网络连接失败，请检查连接后重试。',
    timeoutError: '回答超时，请重试。',
    cancelledError: '已取消，这次提问仍可能计入今日用量。',
    quotaExhausted: '今日消息次数已用完，请明天再来。',
    retryAfter: (seconds: number) => `请等待 ${seconds} 秒后再试。`,
    typing: '正在生成回答…',
    quotaUnknown: '每天 10 条消息',
    quota: (remaining: number, limit: number) => `今日剩余 ${remaining}/${limit} 条`,
    empty: '请输入一个问题。',
    tooLong: `请将消息控制在 ${MAX_INPUT_LENGTH} 个字符以内。`,
    acceptSuggestionHint: '按 Tab 采纳',
    acceptSuggestion: '采纳'
  }
};

function chatEndpoint() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return `${basePath}/api/chat-with-xinbao/`;
}

function predictEndpoint() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return `${basePath}/api/chat-with-xinbao/complete/`;
}

function parseRetryAfterSeconds(response: Response) {
  const raw = response.headers.get('Retry-After');
  if (!raw) return null;
  const asNumber = Number(raw);
  if (Number.isFinite(asNumber) && asNumber > 0) return Math.min(86400, Math.ceil(asNumber));
  const asDate = Date.parse(raw);
  if (!Number.isFinite(asDate)) return null;
  const seconds = Math.ceil((asDate - Date.now()) / 1000);
  return seconds > 0 ? Math.min(86400, seconds) : null;
}

function sanitizeSources(value: unknown): ChatSource[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.flatMap((item, index): ChatSource[] => {
    if (!item || typeof item !== 'object') return [];
    const source = item as Partial<ChatSource>;
    if (
      typeof source.chunkId !== 'string' ||
      typeof source.slug !== 'string' ||
      typeof source.title !== 'string' ||
      typeof source.section !== 'string' ||
      typeof source.href !== 'string' ||
      !source.href.startsWith('/') ||
      source.href.startsWith('//') ||
      source.href.includes('\\') ||
      !source.href.includes('/wiki/') ||
      seen.has(source.chunkId)
    ) return [];
    seen.add(source.chunkId);
    return [{
      number: index + 1,
      chunkId: source.chunkId.slice(0, 180),
      slug: source.slug.slice(0, 120),
      title: source.title.slice(0, 180),
      section: source.section.slice(0, 180),
      href: source.href.slice(0, 300)
    }];
  }).slice(0, 8);
}

// The composer is usable before Markdown and math rendering have loaded.
function PlainAnswer({ content }: { content: string }) {
  return <p style={{ whiteSpace: 'pre-wrap' }}>{content}</p>;
}

// A failed formatting chunk must never discard a completed answer or its sources.
type AnswerProps = ComponentProps<typeof import('@/components/ChatAnswerBody').default>;
const loadAnswer = (): Promise<{ default: ComponentType<AnswerProps> }> =>
  import('@/components/ChatAnswerBody').catch(() => ({ default: PlainAnswer }));
const ChatAnswerBody = lazy(loadAnswer);

function ChatMessageContent({ message, language, onAsk }: {
  message: Message;
  language: Language;
  onAsk?: (draft: string) => void;
}) {
  const strings = copy[language];
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    if (!feedback) return;
    const id = window.setTimeout(() => setFeedback(''), 2200);
    return () => window.clearTimeout(id);
  }, [feedback]);

  async function copyAnswer() {
    const notes = (message.sources || []).map(source =>
      `[${source.number}] ${source.title} ${new URL(source.href, window.location.origin).href}`
    );
    try {
      await navigator.clipboard.writeText([message.content, notes.join('\n')].filter(Boolean).join('\n\n'));
      setFeedback(strings.copied);
    } catch {
      setFeedback(strings.copyFailed);
    }
  }

  if (message.role === 'assistant') {
    return (
      <>
        <Suspense fallback={<PlainAnswer content={message.content} />}>
          <ChatAnswerBody language={language} content={message.content} sources={message.sources} cite={strings.cite} />
        </Suspense>
        <div className="chat-xinbao-notes">
          {message.sources && message.sources.length > 0 && (
            <details onToggle={event => {
              const notes = event.currentTarget;
              const log = notes.closest<HTMLElement>('.chat-xinbao-messages');
              if (!notes.open || !log) return;
              // Reveal the links on small screens while keeping the disclosure in reach.
              const box = notes.getBoundingClientRect();
              const viewport = log.getBoundingClientRect();
              log.scrollTop += Math.max(0, Math.min(box.bottom - viewport.bottom + 6, box.top - viewport.top));
            }}>
              <summary>{strings.sources} ({message.sources.length})</summary>
              <nav aria-label={strings.sources}>
                <ol>
                  {message.sources.map(source => (
                    <li key={source.chunkId} value={source.number}>
                      <div>
                        <WikiHrefLink href={source.href}>
                          {source.title}{source.section && source.section !== source.title ? ` — ${source.section}` : ''}
                        </WikiHrefLink>
                        {onAsk && (
                          <button type="button" onClick={() => onAsk(strings.about(source.title))}
                            aria-label={`${strings.askAbout} · ${source.title}`}>{strings.askAbout}</button>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
          )}
          <button type="button" className="chat-xinbao-copy" onClick={copyAnswer} aria-live="polite">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="7" y="6" width="10" height="12" rx="1.5" /><path d="M13 6V3.5A1.5 1.5 0 0 0 11.5 2H4.5A1.5 1.5 0 0 0 3 3.5v9A1.5 1.5 0 0 0 4.5 14H7" />
            </svg>
            {feedback || strings.copy}
          </button>
        </div>
      </>
    );
  }

  return message.content;
}

function getFocusableElements(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>(
    'button:not([disabled]), [href], textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((element) => !element.hasAttribute('disabled') && element.getAttribute('aria-hidden') !== 'true' && element.getClientRects().length > 0);
}

export function ChatWithXinbaoPanel({ language, onClose, open, restoreRequest }: Props) {
  const strings = copy[language];
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [paperTitle, setPaperTitle] = useState('');
  const [researchAreas, setResearchAreas] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [checkingService, setCheckingService] = useState(false);
  const [retryDeadline, setRetryDeadline] = useState(0);
  const [retryAfterSeconds, setRetryAfterSeconds] = useState<number | null>(null);
  const [retryRequest, setRetryRequest] = useState<RetryRequest | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [serviceAvailable, setServiceAvailable] = useState(true);
  const [limit, setLimit] = useState(10);
  const [mounted, setMounted] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const activeRequestRef = useRef<AbortController | null>(null);
  const predictAbortRef = useRef<AbortController | null>(null);
  const conversationIdRef = useRef('');
  const suggestionRef = useRef('');
  const inputValueRef = useRef('');
  const pendingPredictRef = useRef(0);
  const consumedPredictRef = useRef(0);
  const predictSpendSeqRef = useRef(0);
  const pagePathRef = useRef('');
  const drag = useRef<{ id: number; y: number } | null>(null);
  const readingPosition = useRef(0);
  const keepReading = useRef(false);
  const lastSeen = useRef<Message[]>([]);
  const requestVersion = useRef(0);
  const [refresh, setRefresh] = useState(0);
  const [suggestion, setSuggestion] = useState('');
  const [composing, setComposing] = useState(false);
  const [predictSpendId, setPredictSpendId] = useState(0);
  const pathname = usePathname() || '';
  const quotaExhausted = remaining === 0;
  const composerDisabled = loading || quotaExhausted || !serviceAvailable;

  useLayoutEffect(() => {
    if (!open || minimized) return;
    const title = document.querySelector('article[data-page-type="publication"] h1.wiki-title');
    setPaperTitle(title?.textContent?.trim() || '');
    const labels = document.querySelectorAll('[data-research-guide] [data-guide-area] h3 a');
    setResearchAreas(Array.from(labels, link => link.textContent?.trim() || '').filter(Boolean));
  }, [open, minimized, pathname]);
  inputValueRef.current = input;
  suggestionRef.current = suggestion;

  useEffect(() => {
    setMounted(true);
    return () => {
      activeRequestRef.current?.abort();
      predictAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (open) setMinimized(false);
  }, [open, restoreRequest]);

  useEffect(() => {
    if (!open) {
      activeRequestRef.current?.abort();
      predictAbortRef.current?.abort();
      predictAbortRef.current = null;
      pendingPredictRef.current = 0;
      consumedPredictRef.current = predictSpendSeqRef.current;
      suggestionRef.current = '';
      setSuggestion('');
    }
  }, [open]);

  useEffect(() => {
    // Language changes start a fresh localized session.
    activeRequestRef.current?.abort();
    activeRequestRef.current = null;
    requestVersion.current++;
    predictAbortRef.current?.abort();
    setLoading(false);
    setInput('');
    setSuggestion('');
    suggestionRef.current = '';
    pendingPredictRef.current = 0;
    consumedPredictRef.current = 0;
    predictSpendSeqRef.current = 0;
    setPredictSpendId(0);
    setComposing(false);
    setError('');
    setRetryRequest(null);
    setMessages([]);
    conversationIdRef.current = crypto.randomUUID();
  }, [language]);

  useLayoutEffect(() => {
    if (!open || minimized) return;
    const scroller = messagesRef.current;
    if (!scroller) return;
    if (!messages.length) scroller.scrollTop = 0;
    else if (messages !== lastSeen.current && !keepReading.current) {
      const question = scroller.querySelectorAll<HTMLElement>('.chat-xinbao-message.user');
      const latest = question[question.length - 1];
      if (latest) {
        const top = latest.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
        // Keep the question in context without scrolling past the start of a long reply.
        scroller.scrollTop = Math.max(0, top - 18 + Math.max(0, latest.offsetHeight - scroller.clientHeight * .4));
      }
    } else {
      scroller.scrollTop = readingPosition.current;
    }
    lastSeen.current = messages;
    readingPosition.current = scroller.scrollTop;
  }, [messages, open, minimized]);

  useLayoutEffect(() => {
    if (!open || minimized) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    const background = Array.from(document.body.children).filter((child): child is HTMLElement =>
      child instanceof HTMLElement && !child.inert && !child.matches('script, style, link, .chat-xinbao-backdrop')
      && child !== shellRef.current
    );
    background.forEach(child => { child.inert = true; });
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = previous;
      background.forEach(child => { child.inert = false; });
    };
  }, [open, minimized, mounted]);

  useEffect(() => {
    if (!open || minimized || !mounted) return;
    const coarse = window.matchMedia('(hover: none), (pointer: coarse), (max-width: 720px)').matches;
    if (coarse || inputRef.current?.disabled) {
      shellRef.current?.focus({ preventScroll: true });
      return;
    }
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open, minimized, restoreRequest, mounted]);

  useEffect(() => {
    if (!open || minimized) return;
    const viewport = window.visualViewport;
    if (!viewport) return;

    const apply = () => {
      const shell = shellRef.current;
      if (!shell) return;
      const keyboardInset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      shell.style.setProperty('--chat-keyboard-inset', `${keyboardInset}px`);
    };

    apply();
    viewport.addEventListener('resize', apply);
    viewport.addEventListener('scroll', apply);
    return () => {
      viewport.removeEventListener('resize', apply);
      viewport.removeEventListener('scroll', apply);
      shellRef.current?.style.removeProperty('--chat-keyboard-inset');
    };
  }, [open, minimized, mounted]);

  useEffect(() => {
    if (!open || minimized) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (event.isComposing || event.keyCode === 229) return;
        if (suggestionRef.current) {
          event.preventDefault();
          cancelComposerPredict();
          return;
        }
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !shellRef.current) return;
      const focusable = getFocusableElements(shellRef.current);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || active === shellRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, minimized, onClose, messages, loading, error, quotaExhausted]);

  useEffect(() => {
    if (!open || !retryDeadline) return;
    let timer = 0;
    function updateWait() {
      window.clearTimeout(timer);
      const left = Math.ceil((retryDeadline - Date.now()) / 1000);
      setRetryAfterSeconds(left > 0 ? left : null);
      if (left <= 0) {
        setRetryDeadline(0);
        setError('');
        if (quotaExhausted) setRefresh(value => value + 1);
      } else if (!document.hidden) {
        // Mobile browsers pause timers in the background. Recompute from the
        // server's deadline and avoid waking every second for a daily limit.
        timer = window.setTimeout(updateWait, quotaExhausted ? left * 1000 : 1000);
      }
    }
    updateWait();
    document.addEventListener('visibilitychange', updateWait);
    window.addEventListener('focus', updateWait);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', updateWait);
      window.removeEventListener('focus', updateWait);
    };
  }, [retryDeadline, open, quotaExhausted]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const version = requestVersion.current;
    const check = new AbortController();
    const timer = window.setTimeout(() => check.abort(), 10_000);
    setCheckingService(true);

    async function refreshQuota() {
      try {
        const response = await fetch(chatEndpoint(), { method: 'GET', signal: check.signal });
        const data = await response.json().catch(() => null) as {
          remaining?: unknown;
          limit?: unknown;
          meta?: { modelApiConfigured?: unknown };
          error?: unknown;
        } | null;
        if (cancelled || version !== requestVersion.current) return;
        if (!response.ok) {
          if (response.status === 503) setServiceAvailable(false);
          return;
        }
        if (typeof data?.limit === 'number') setLimit(data.limit);
        if (typeof data?.remaining === 'number') setRemaining(data.remaining);
        if (data) setServiceAvailable(data.meta?.modelApiConfigured !== false);
      } catch {
        // A transient quota read failure leaves the last known state intact.
      } finally {
        window.clearTimeout(timer);
        if (!cancelled) setCheckingService(false);
      }
    }

    void refreshQuota();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      check.abort();
    };
  }, [open, language, refresh]);

  function syncComposerFieldSize() {
    const field = fieldRef.current;
    const sizer = sizerRef.current;
    if (!field || !sizer) return;
    const maxHeight = Number.parseFloat(window.getComputedStyle(field).maxHeight);
    const contentHeight = sizer.scrollHeight + field.offsetHeight - field.clientHeight;
    const grow = Number.isFinite(maxHeight) ? Math.min(contentHeight, maxHeight) : contentHeight;
    field.style.setProperty('--chat-composer-grow', `${Math.ceil(grow)}px`);
  }

  function syncGhostScroll() {
    const textarea = inputRef.current;
    const ghost = ghostRef.current;
    if (!textarea || !ghost) return;
    ghost.scrollTop = textarea.scrollTop;
    ghost.scrollLeft = textarea.scrollLeft;
  }

  function syncComposerGhostLayout() {
    syncComposerFieldSize();
    const textarea = inputRef.current;
    if (textarea && textarea.selectionStart === textarea.value.length) {
      textarea.scrollTop = textarea.value || suggestionRef.current ? textarea.scrollHeight : 0;
    }
    syncGhostScroll();
  }

  function cancelComposerPredict() {
    predictAbortRef.current?.abort();
    predictAbortRef.current = null;
    if (pendingPredictRef.current) consumedPredictRef.current = pendingPredictRef.current;
    pendingPredictRef.current = 0;
    suggestionRef.current = '';
    setSuggestion('');
  }

  function resetComposerPredictState() {
    predictAbortRef.current?.abort();
    predictAbortRef.current = null;
    pendingPredictRef.current = 0;
    consumedPredictRef.current = 0;
    predictSpendSeqRef.current = 0;
    suggestionRef.current = '';
    setSuggestion('');
    setPredictSpendId(0);
  }

  function armComposerPredictAfterQuotaSpend(remainingAfterTurn: number | null) {
    predictAbortRef.current?.abort();
    predictAbortRef.current = null;
    suggestionRef.current = '';
    setSuggestion('');
    if (remainingAfterTurn === 0) {
      pendingPredictRef.current = 0;
      consumedPredictRef.current = predictSpendSeqRef.current;
      return;
    }
    predictSpendSeqRef.current += 1;
    pendingPredictRef.current = predictSpendSeqRef.current;
    consumedPredictRef.current = 0;
    setPredictSpendId(predictSpendSeqRef.current);
  }

  function acceptSuggestion() {
    const suffix = suggestionRef.current;
    if (!suffix || composing) return;
    const next = `${inputValueRef.current}${suffix}`.slice(0, MAX_INPUT_LENGTH);
    inputValueRef.current = next;
    setInput(next);
    suggestionRef.current = '';
    setSuggestion('');
    pendingPredictRef.current = 0;
    requestAnimationFrame(() => {
      const textarea = inputRef.current;
      if (!textarea) return;
      const end = next.length;
      textarea.focus();
      textarea.setSelectionRange(end, end);
      syncGhostScroll();
    });
  }

  function updateCaretFromTextarea(textarea: HTMLTextAreaElement) {
    const atEnd = textarea.selectionStart === textarea.value.length && textarea.selectionEnd === textarea.value.length;
    if (!atEnd) cancelComposerPredict();
  }

  useLayoutEffect(() => {
    syncComposerGhostLayout();
  }, [input, suggestion, open, minimized]);

  useEffect(() => {
    if (!open || minimized) return;
    function onResize() {
      syncComposerGhostLayout();
    }
    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
    };
  }, [open, minimized]);

  useEffect(() => {
    if (pagePathRef.current && pagePathRef.current !== pathname) cancelComposerPredict();
    pagePathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const spendId = pendingPredictRef.current;
    if (!spendId || spendId === consumedPredictRef.current) return;
    if (composing) return;
    const draft = inputValueRef.current;
    const textarea = inputRef.current;
    const caretIsAtEnd = !textarea || (textarea.selectionStart === draft.length && textarea.selectionEnd === draft.length);
    if (!canFlushComposerPredict({
      draft,
      caretAtEnd: caretIsAtEnd,
      composing,
      disabled: composerDisabled
    })) {
      cancelComposerPredict();
      return;
    }

    consumedPredictRef.current = spendId;
    pendingPredictRef.current = 0;
    const requestDraft = normalizeComposerPredictDraft(draft);
    const controller = new AbortController();
    predictAbortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 4_000);
    const turns = contextTurnsForPredict(messages);
    void fetch(predictEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        draft: requestDraft,
        language,
        pagePath: pathname || window.location.pathname,
        recentTurns: turns
      }),
      signal: controller.signal
    }).then(async (response) => {
      if (!response.ok) return;
      const data = await response.json().catch(() => null) as { suggestion?: unknown } | null;
      if (controller.signal.aborted) return;
      const suffix = alignArrivedSuggestion(
        requestDraft,
        inputValueRef.current,
        typeof data?.suggestion === 'string' ? data.suggestion : ''
      );
      suggestionRef.current = suffix;
      setSuggestion(suffix);
    }).catch(() => {
      if (!controller.signal.aborted && suggestionRef.current) {
        suggestionRef.current = '';
        setSuggestion('');
      }
    }).finally(() => {
      window.clearTimeout(timeout);
      if (predictAbortRef.current === controller) predictAbortRef.current = null;
    });

    return () => {
      window.clearTimeout(timeout);
    };
  }, [predictSpendId, composing, composerDisabled, open, messages, language, pathname]);

  function rollbackFailedUserMessage(message: string, appended: boolean) {
    if (!appended) return;
    setMessages((current) => {
      const last = current[current.length - 1];
      if (!last || last.role !== 'user' || last.content !== message) return current;
      return current.slice(0, -1);
    });
  }

  async function sendMessage(message: string, language: Language, appendUserMessage: boolean) {
    if (activeRequestRef.current || retryAfterSeconds) return;
    if (quotaExhausted) {
      setError(strings.quotaExhausted);
      return;
    }

    setError('');
    setRetryRequest(null);
    setInput('');
    cancelComposerPredict();
    void loadAnswer().catch(() => {});
    setLoading(true);
    let appended = false;
    if (appendUserMessage) {
      keepReading.current = false;
      setMessages((current) => [...current, { role: 'user', content: message }]);
      appended = true;
    }

    // Keep references to the last cited public passages, never the transcript.
    const previous = messages.at(-1);
    const citations = previous?.role === 'assistant' ? previous.sources : undefined;
    const followUpSlug = citations?.length && citations.every(source => source.slug === citations[0].slug)
      ? citations[0].slug : undefined;
    const followUpFocus = previous?.role === 'assistant' ? previous.followUpFocus : undefined;
    const followUpSlugs = previous?.role === 'assistant' ? previous.followUpSlugs : undefined;
    const followUpChunks = citations?.length ? citations
      .filter(s => s.chunkId.startsWith(s.slug + '#') && s.chunkId.length <= 256)
      .slice(0, 6).map(s => s.chunkId) : undefined;
    const controller = new AbortController();
    requestVersion.current++;
    activeRequestRef.current = controller;
    let timedOut = false;
    let shouldArmComposerPredict = false;
    let remainingAfterQuotaSpend: number | null = null;
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, CLIENT_REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(chatEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language, conversationId: conversationIdRef.current || (conversationIdRef.current = crypto.randomUUID()), followUpSlug, followUpSlugs, followUpFocus, followUpChunks }),
        signal: controller.signal
      });
      const data = await response.json().catch(() => null) as
        | { reply?: unknown; error?: unknown; remaining?: unknown; limit?: unknown; sources?: unknown; followUpSlugs?: unknown; followUpFocus?: unknown }
        | null;
      if (activeRequestRef.current !== controller) return;
      controller.signal.throwIfAborted();

      if (typeof data?.limit === 'number') setLimit(data.limit);
      if (typeof data?.remaining === 'number') setRemaining(data.remaining);

      if (!response.ok) {
        rollbackFailedUserMessage(message, appended);
        setInput(message);
        const retryAfter = parseRetryAfterSeconds(response);
        if (retryAfter) {
          setRetryDeadline(Date.now() + retryAfter * 1000);
          setRetryAfterSeconds(retryAfter);
        }
        const serverError = typeof data?.error === 'string' ? data.error : '';
        const visibleError = serverError || (retryAfter ? '' : strings.genericError);
        setRetryRequest({ message, language });
        setError(visibleError);
        // A single POST failure is not a health verdict. Keep quick-asks usable when quota remains.
        if (response.status !== 429 && (typeof data?.remaining === 'number' ? data.remaining > 0 : remaining === null || remaining > 0)) {
          setServiceAvailable(true);
        }
        return;
      }

      const reply = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!reply) {
        rollbackFailedUserMessage(message, appended);
        setInput(message);
        setRetryRequest({ message, language });
        setError(strings.genericError);
        return;
      }

      setServiceAvailable(true);
      // Preserve the order in the question even if citations were renumbered.
      // An ordinal follow-up may cite just one member of the previous group.
      const sources = sanitizeSources(data?.sources);
      const known = new Set([...sources.map(s => s.slug), ...(followUpSlugs || [])]);
      const order = data?.followUpSlugs;
      const subjects = Array.isArray(order) && order.length >= 2 && order.length <= 4 &&
        order.every(slug => typeof slug === 'string' && known.has(slug)) ? order : undefined;
      setMessages((current) => [...current, {
        role: 'assistant',
        content: reply,
        sources, followUpSlugs: subjects,
        followUpFocus: sources.length && typeof data?.followUpFocus === 'string' ? data.followUpFocus : undefined
      }]);
      shouldArmComposerPredict = true;
      remainingAfterQuotaSpend = typeof data?.remaining === 'number' ? data.remaining : remaining;
    } catch (requestError) {
      if (activeRequestRef.current !== controller) return;
      rollbackFailedUserMessage(message, appended);
      setInput(message);
      setRetryRequest({ message, language });
      const aborted = requestError instanceof DOMException && requestError.name === 'AbortError';
      // The server can already have reserved a turn when a request is interrupted.
      setRefresh(value => value + 1);
      setError(aborted ? (timedOut ? strings.timeoutError : strings.cancelledError) : strings.networkError);
    } finally {
      clearTimeout(timeout);
      if (activeRequestRef.current === controller) {
        activeRequestRef.current = null;
        setLoading(false);
        if (shouldArmComposerPredict) armComposerPredictAfterQuotaSpend(remainingAfterQuotaSpend);
        if (!keepReading.current && open && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
        }
      }
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (composerDisabled || retryAfterSeconds) return;
    const message = input.trim();
    if (!message) {
      setError(strings.empty);
      return;
    }
    if (message.length > MAX_INPUT_LENGTH) {
      setError(strings.tooLong);
      return;
    }

    await sendMessage(message, language, true);
  }

  function cancelRequest() {
    activeRequestRef.current?.abort();
  }

  function retryLastRequest() {
    if (!retryRequest || loading || quotaExhausted) return;
    void sendMessage(retryRequest.message, retryRequest.language, true);
  }

  function insertDraft(message: string) {
    if (composerDisabled || input.trim() || composing) return;
    cancelComposerPredict();
    setInput(message);
    // Focus during the tap so the mobile keyboard opens with the draft.
    inputRef.current?.focus({ preventScroll: true });
    requestAnimationFrame(() => inputRef.current?.setSelectionRange(message.length, message.length));
  }

  function startNewChat() {
    keepReading.current = false;
    conversationIdRef.current = crypto.randomUUID();
    activeRequestRef.current?.abort();
    activeRequestRef.current = null;
    setLoading(false);
    setInput('');
    resetComposerPredictState();
    setComposing(false);
    setError('');
    setRetryRequest(null);
    setMessages([]);
    setRefresh((value) => value + 1);
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  const showQuickPrompts = !input.trim() && !composerDisabled && !retryAfterSeconds && !composing;
  const prompts = paperTitle
    ? [{ id: 'paper', message: strings.paper(paperTitle) }, ...strings.quickPrompts.filter(item => item.id !== 'projects')]
    : researchAreas.length
      ? [...strings.quickPrompts.slice(0, 1), ...researchAreas.map(label => ({
          id: label,
          message: language === 'zh' ? '“' + label + '”主要研究什么？' : 'What does Xinbao study in ' + label + '?'
        }))]
      : strings.quickPrompts;
  const waitHint = retryAfterSeconds && !quotaExhausted && serviceAvailable ? strings.retryAfter(retryAfterSeconds) : '';
  const baseError = !serviceAvailable ? strings.genericError : quotaExhausted ? strings.quotaExhausted : error;
  const visibleError = baseError && waitHint && !baseError.includes(String(retryAfterSeconds))
    ? `${baseError} ${waitHint}`
    : (baseError || waitHint);

  if (!mounted) return null;

  return createPortal(
    <>
      {open && minimized && (
        <button
          aria-label={strings.restore}
          autoFocus
          className="chat-xinbao-minimized"
          onClick={() => setMinimized(false)}
          type="button"
        >
          {strings.title}
        </button>
      )}
      {open && !minimized && (
        <>
        <button
          aria-label={strings.close}
          className="chat-xinbao-backdrop"
          tabIndex={-1}
          onClick={onClose}
          type="button"
        />
        <section
          aria-busy={loading || undefined}
          onClick={(event) => {
            const link = (event.target as Element).closest('a');
            if (link && link.target !== '_blank' && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onClose();
          }}
          aria-labelledby="chat-xinbao-heading"
          aria-modal="true"
          className="chat-xinbao-shell"
          data-empty={!messages.length || undefined}
          tabIndex={-1}
          lang={language === 'zh' ? 'zh-CN' : 'en'}
          onPointerDown={(event) => {
            if (event.isPrimary && (event.target as HTMLElement).closest('.chat-xinbao-grab')) {
              drag.current = { id: event.pointerId, y: event.clientY };
              event.currentTarget.setPointerCapture(event.pointerId);
            }
          }}
          onPointerCancel={() => { drag.current = null; }}
          onLostPointerCapture={() => { drag.current = null; }}
          onPointerUp={(event) => {
            if (drag.current?.id !== event.pointerId) return;
            const delta = event.clientY - drag.current.y;
            drag.current = null;
            if (delta > 72) onClose();
          }}
          ref={shellRef}
          role="dialog"
        >
          <div aria-hidden="true" className="chat-xinbao-grab"><span /></div>
          <header className="chat-xinbao-header">
            <h2 id="chat-xinbao-heading">{strings.title}</h2>
            <div className="chat-xinbao-actions">
              {messages.length > 0 && (
                <button aria-label={strings.newChat} className="chat-xinbao-new-chat" onClick={startNewChat} type="button">
                  {strings.newChat}
                </button>
              )}
              <button aria-label={strings.minimize} title={strings.minimize} onClick={() => setMinimized(true)} type="button">
                <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 14h14" /></svg>
              </button>
              <button aria-label={strings.close} title={strings.close} onClick={onClose} type="button">
                <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m4 4 12 12M4 16 16 4" /></svg>
              </button>
            </div>
          </header>
          {!messages.length && <p className="chat-xinbao-intro"><ProfileLink language={language} text={strings.greeting} /></p>}
          <div
            className="chat-xinbao-messages"
            ref={messagesRef}
            onScroll={(event) => {
              const scroller = event.currentTarget;
              if (loading && scroller.scrollTop < readingPosition.current) keepReading.current = true;
              if (scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 8) keepReading.current = false;
              readingPosition.current = scroller.scrollTop;
            }}
            role={messages.length ? 'log' : undefined}
            aria-label={messages.length ? strings.title : undefined}
            tabIndex={messages.length ? 0 : undefined}
          >
            {!messages.length && showQuickPrompts && (
              <div className="chat-xinbao-welcome">
                <h3>{strings.intro}</h3>
                <div aria-label={strings.quickPromptsLabel} className="chat-xinbao-quick-replies" role="group">
                  {prompts.map(prompt => (
                    <button
                      className="chat-xinbao-quick-reply"
                      key={prompt.id}
                      title={strings.insert}
                      aria-label={`${strings.insert} · ${prompt.message}`}
                      onClick={() => insertDraft(prompt.message)}
                      type="button"
                    >
                      {prompt.message}
                      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M16 4v6a2 2 0 0 1-2 2H4m5-5-5 5 5 5" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((message, index) => (
              <div className={`chat-xinbao-message ${message.role}`} key={`${message.role}-${index}`}>
                <ChatMessageContent message={message} language={language} onAsk={showQuickPrompts ? insertDraft : undefined} />
              </div>
            ))}
            {loading && <div className="chat-xinbao-typing" role="status">{strings.typing}</div>}
          </div>
          {visibleError && (
            <div className="chat-xinbao-error">
              <span role="status" aria-live={waitHint ? 'off' : 'polite'}>{visibleError}</span>
              {!serviceAvailable ? (
                <button className="chat-xinbao-retry" disabled={checkingService} aria-busy={checkingService}
                  onClick={() => setRefresh(value => value + 1)} type="button">
                  {strings.retry}
                </button>
              ) : retryRequest && !quotaExhausted && (
                <button className="chat-xinbao-retry" disabled={loading || Boolean(retryAfterSeconds)} onClick={retryLastRequest} type="button">
                  {strings.retry}
                </button>
              )}
            </div>
          )}
          <form className="chat-xinbao-composer" onSubmit={submit}>
            <label className="sr-only" htmlFor="chat-with-xinbao-input">{strings.inputLabel}</label>
            <div className="chat-xinbao-composer-row">
              <div className={`chat-xinbao-composer-field${composerDisabled ? ' is-disabled' : ''}${suggestion ? ' has-ghost' : ''}`} ref={fieldRef}>
                <div aria-hidden="true" className="chat-xinbao-composer-sizer" ref={sizerRef}>
                  <span>{input}</span>
                  {suggestion ? <span className="chat-xinbao-composer-ghost-suffix">{suggestion}</span> : null}
                  {(input.endsWith('\n') || suggestion.endsWith('\n')) ? '\n' : null}
                </div>
                <div aria-hidden="true" className="chat-xinbao-composer-ghost" ref={ghostRef}>
                  <span>{input}</span>
                  {suggestion ? (
                    <span
                      className="chat-xinbao-composer-ghost-suffix"
                      onPointerDown={(event) => {
                        if (event.pointerType === 'mouse' || composing || composerDisabled) return;
                        event.preventDefault();
                        acceptSuggestion();
                      }}
                    >
                      {suggestion}
                    </span>
                  ) : null}
                  {(input.endsWith('\n') || suggestion.endsWith('\n')) ? '\n' : null}
                </div>
                <textarea
                  disabled={composerDisabled}
                  enterKeyHint="enter"
                  id="chat-with-xinbao-input"
                  maxLength={MAX_INPUT_LENGTH}
                  onChange={(event) => {
                    const next = event.target.value;
                    const atEnd = event.target.selectionStart === next.length && event.target.selectionEnd === next.length;
                    const nextSuggestion = trimComposerSuggestion(input, suggestionRef.current, next, atEnd);
                    suggestionRef.current = nextSuggestion;
                    setSuggestion(nextSuggestion);
                    if (!atEnd) cancelComposerPredict();
                    if ('isComposing' in event.nativeEvent && event.nativeEvent.isComposing) setComposing(true);
                    if (retryRequest) {
                      setRetryRequest(null);
                      setError('');
                    }
                    setInput(next);
                  }}
                  onCompositionStart={() => setComposing(true)}
                  onCompositionEnd={(event) => {
                    setComposing(false);
                    updateCaretFromTextarea(event.currentTarget);
                  }}
                  onClick={(event) => updateCaretFromTextarea(event.currentTarget)}
                  onKeyUp={(event) => updateCaretFromTextarea(event.currentTarget)}
                  onSelect={(event) => updateCaretFromTextarea(event.currentTarget)}
                  onScroll={syncGhostScroll}
                  onKeyDown={(event) => {
                    const isIme = event.nativeEvent.isComposing || event.key === 'Process' || event.keyCode === 229;
                    if (isIme) return;
                    if (event.key === 'Tab' && !event.shiftKey && suggestionRef.current) {
                      event.preventDefault();
                      event.stopPropagation();
                      acceptSuggestion();
                      return;
                    }
                    if (event.key === 'Escape' && suggestionRef.current) {
                      event.preventDefault();
                      event.stopPropagation();
                      cancelComposerPredict();
                      return;
                    }
                    if (event.key === 'ArrowRight' && suggestionRef.current) {
                      const textarea = event.currentTarget;
                      if (textarea.selectionStart === textarea.value.length && textarea.selectionEnd === textarea.value.length) {
                        event.preventDefault();
                        acceptSuggestion();
                        return;
                      }
                    }
                    if (event.key === 'Enter' && !event.shiftKey) {
                      const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
                      if (coarse) return;
                      event.preventDefault();
                      event.currentTarget.form?.requestSubmit();
                    }
                  }}
                  placeholder={suggestion ? '' : messages.length ? strings.followUp : strings.placeholder}
                  ref={inputRef}
                  rows={1}
                  value={input}
                />
              </div>
              {loading ? (
                <button
                  className="chat-xinbao-cancel"
                  key="cancel"
                  onClick={(event) => {
                    // Aborting can synchronously replace Cancel with Send before the click's default action.
                    event.preventDefault();
                    cancelRequest();
                  }}
                  type="button"
                  title={strings.cancel} aria-label={strings.cancel}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="12" height="12" rx="1" /></svg>
                </button>
              ) : (
                <button key="send" disabled={!input.trim() || composerDisabled || Boolean(retryAfterSeconds)} type="submit" title={strings.send} aria-label={strings.send}>
                  <svg width="21" height="21" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M10 17V3m-6 6 6-6 6 6" />
                  </svg>
                </button>
              )}
            </div>
            <div className="chat-xinbao-composer-footer">
              <span className="chat-xinbao-composer-hint">
                {suggestion ? (
                  <>
                    <span className="chat-xinbao-composer-hint-tab">{strings.acceptSuggestionHint}</span>
                    <button
                      className="chat-xinbao-composer-accept"
                      disabled={composerDisabled || composing}
                      onClick={() => acceptSuggestion()}
                      type="button"
                    >
                      {strings.acceptSuggestion}
                    </button>
                  </>
                ) : strings.privacy}
              </span>
              <span>{input.length >= MAX_INPUT_LENGTH - 100 ? ` ${input.length}/${MAX_INPUT_LENGTH}` :
                remaining === null ? strings.quotaUnknown : strings.quota(remaining, limit)}</span>
            </div>
          </form>
        </section>
        </>
      )}
    </>,
    document.body
  );
}
