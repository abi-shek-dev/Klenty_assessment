import { useEffect } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      for (const { key, ctrl, meta, shift, alt, handler } of shortcuts) {
        const ctrlMatch = ctrl ? (e.ctrlKey || e.metaKey) : !e.ctrlKey && !e.metaKey;
        const shiftMatch = shift ? e.shiftKey : !e.shiftKey;
        const altMatch = alt ? e.altKey : !e.altKey;
        const keyMatch = e.key.toLowerCase() === key.toLowerCase();

        // For ctrl shortcuts, don't require the extra checks
        if (ctrl && (e.ctrlKey || e.metaKey) && keyMatch) {
          e.preventDefault();
          handler(e);
          return;
        }
        if (!ctrl && !e.ctrlKey && !e.metaKey && keyMatch && shiftMatch && altMatch) {
          handler(e);
          return;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
};
