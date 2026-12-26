'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

type Language = 'en' | 'zh';
type Props = { language: Language };

const loadChatWithXinbaoPanel = () =>
  import('@/components/ChatWithXinbaoPanel').then((module) => module.ChatWithXinbaoPanel);

const ChatWithXinbaoPanel = dynamic(loadChatWithXinbaoPanel, { ssr: false });

function prefetchChatPanelAssets() {
  // The panel imports the renderer's stylesheet and its matching font assets.
  void loadChatWithXinbaoPanel();
}

const openLabels: Record<Language, string> = {
  en: 'Ask Xinbaopedia with AI',
  zh: '打开 AI 站内问答'
};

export function ChatWithXinbao({ language }: Props) {
  const [hasOpened, setHasOpened] = useState(false);
  const [open, setOpen] = useState(false);
  const [restoreRequest, setRestoreRequest] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let idleId = 0;
    let fallback = 0;
    const arm = () => prefetchChatPanelAssets();
    if (typeof requestIdleCallback === 'function') {
      idleId = requestIdleCallback(arm, { timeout: 2500 });
    } else {
      fallback = window.setTimeout(arm, 400);
    }
    return () => {
      if (idleId && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleId);
      if (fallback) window.clearTimeout(fallback);
    };
  }, []);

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
        aria-label={openLabels[language]}
        className="chat-xinbao-trigger"
        onClick={() => {
          setHasOpened(true);
          setOpen(true);
          setRestoreRequest((current) => current + 1);
        }}
        onFocus={prefetchChatPanelAssets}
        onPointerEnter={prefetchChatPanelAssets}
        ref={triggerRef}
        type="button"
      >
        <span aria-hidden="true">AI</span>
      </button>
      {hasOpened && (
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
