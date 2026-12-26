'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

type Language = 'en' | 'zh';
type Props = { language: Language };

const loadChatWithOwnerPanel = () =>
  import('@/components/ChatWithOwnerPanel').then((module) => module.ChatWithOwnerPanel);

const ChatWithOwnerPanel = dynamic(loadChatWithOwnerPanel, { ssr: false });

function prefetchChatPanelAssets() {
  // The panel imports the renderer's stylesheet and its matching font assets.
  void loadChatWithOwnerPanel();
}

const openLabels: Record<Language, string> = {
  en: 'Ask MyWiki with AI',
  zh: '打开 AI 站内问答'
};

export function ChatWithOwner({ language }: Props) {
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
        className="chat-owner-trigger"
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
        <ChatWithOwnerPanel
          language={language}
          onClose={closeChat}
          open={open}
          restoreRequest={restoreRequest}
        />
      )}
    </>
  );
}
