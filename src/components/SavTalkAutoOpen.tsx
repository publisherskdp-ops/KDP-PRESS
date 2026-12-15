'use client';

import { useEffect } from 'react';

type SavTalkCall = [method: 'call' | 'on' | 'off', name: string, handler?: (payload?: unknown) => void];

// Before widget.js loads this is a stub whose queue the widget replays; afterwards it is the real API.
type SavTalkApi = {
  q?: SavTalkCall[];
  call?: (name: string) => void;
  on?: (event: string, handler: (payload?: unknown) => void) => void;
  off?: (event: string, handler: (payload?: unknown) => void) => void;
};

declare global {
  interface Window {
    SavTalkWidget?: SavTalkApi;
  }
}

function savTalk(...[method, name, handler]: SavTalkCall) {
  const api = (window.SavTalkWidget ??= { q: [] });
  if (method === 'call' && api.call) api.call(name);
  else if (method !== 'call' && handler && api[method]) api[method](name, handler);
  else (api.q ??= []).push([method, name, handler]);
}

// The widget focuses itself about 60 ms after it is maximized.
const WIDGET_FOCUS_DELAY_MS = 100;

/** Opens the chat without taking keyboard focus from the page, e.g. from a checkout field being typed in. */
function openChat() {
  const isWidget = (el: Element | null) => !!el?.hasAttribute('data-live-chat-widget');
  const previous = document.activeElement;

  savTalk('call', 'maximize');
  if (isWidget(previous)) return;

  setTimeout(() => {
    const current = document.activeElement;
    if (!isWidget(current)) return;
    const focused = current?.shadowRoot?.activeElement;
    if (focused instanceof HTMLElement) focused.blur();
    if (previous instanceof HTMLElement && previous !== document.body) previous.focus({ preventScroll: true });
  }, WIDGET_FOCUS_DELAY_MS);
}

/** Opens the SavTalk chat on page load, and again whenever an agent sends a new message. */
export default function SavTalkAutoOpen() {
  useEffect(() => {
    const onNewEvent = (payload?: unknown) => {
      // Deferred: the widget only plays its new-message sound if the panel is still closed after this handler.
      if ((payload as { author?: string } | undefined)?.author === 'agent') setTimeout(openChat, 0);
    };

    savTalk('on', 'ready', openChat);
    savTalk('on', 'new_event', onNewEvent);
    return () => {
      savTalk('off', 'ready', openChat);
      savTalk('off', 'new_event', onNewEvent);
    };
  }, []);

  return null;
}
