"use client";

import { useEffect } from "react";

type ShortcutHandler = (event: KeyboardEvent) => void;

export function useKeyboardShortcut(key: string, handler: ShortcutHandler, metaKey = false) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isMeta = metaKey ? (event.metaKey || event.ctrlKey) : true;
      if (event.key.toLowerCase() === key.toLowerCase() && isMeta) {
        // Prevent shortcut if user is typing in an input/textarea
        const target = event.target as HTMLElement;
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
            return;
        }
        event.preventDefault();
        handler(event);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [key, handler, metaKey]);
}
