'use client';

import { useRef, useState } from 'react';

type Language = 'en' | 'zh';
type Props = { language: Language };

const loadChatWithXinbaoPanel = () =>
  import('@/components/ChatWithXinbaoPanel').then((module) => module.ChatWithXinbaoPanel);

type ChatPanel = Awaited<ReturnType<typeof loadChatWithXinbaoPanel>>;

function prefetchChatPanelAssets() {
  void loadChatWithXinbaoPanel().catch(() => {});
}

const openLabels: Record<Language, string> = {
  en: 'Ask Xinbaopedia with AI',
  zh: '打开 AI 站内问答'
};

export function ChatWithXinbao({ language }: Props) {
  const [ChatWithXinbaoPanel, setPanel] = useState<ChatPanel | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [open, setOpen] = useState(false);
  const [restoreRequest, setRestoreRequest] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);

  async function openChat() {
    if (status === 'loading') return;
    if (!ChatWithXinbaoPanel) {
      setStatus('loading');
      try {
        const Panel = await loadChatWithXinbaoPanel();
        setPanel(() => Panel);
        setStatus('idle');
      } catch {
        setStatus('error');
        return;
      }
    }
    setOpen(true);
    setRestoreRequest((current) => current + 1);
  }

  const label = status === 'loading' ? (language === 'zh' ? '正在打开问答' : 'Opening chat')
    : status === 'error' ? (language === 'zh' ? '问答加载失败，点击重试' : 'Chat failed to load. Retry')
    : openLabels[language];

  function closeChat() {
    setOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <button
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-busy={status === 'loading' || undefined}
        aria-label={label}
        title={status === 'error' ? label : undefined}
        className="chat-xinbao-trigger"
        onClick={openChat}
        onPointerDown={prefetchChatPanelAssets}
        onFocus={prefetchChatPanelAssets}
        onPointerEnter={prefetchChatPanelAssets}
        ref={triggerRef}
        type="button"
      >
        {status === 'loading' ? (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10" cy="10" r="8" opacity=".25" />
            <path d="M10 2a8 8 0 0 1 8 8" />
          </svg>
        ) : <span aria-hidden="true">{status === 'error' ? '↻' : 'AI'}</span>}
      </button>
      {ChatWithXinbaoPanel && (
        <ChatWithXinbaoPanel
          language={language}
          onClose={closeChat}
          open={open}
          restoreRequest={restoreRequest}
        />
      )}
    </>
  );
}
