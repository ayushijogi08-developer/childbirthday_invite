import { useEffect, useRef, useState } from 'react';
import { Check, Languages } from 'lucide-react';
import type { Language } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

const OPTIONS: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (nextLang: Language) => {
    setLang(nextLang);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="fixed top-4 right-4 z-50">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Choose language"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`flex h-11 w-11 items-center justify-center rounded-full bg-cloud text-navy shadow-md ring-1 ring-navy/10 ${
          prefersReducedMotion ? '' : 'transition-transform hover:scale-105 active:scale-95'
        }`}
      >
        <Languages className="h-5 w-5" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Language options"
          className="absolute right-0 mt-2 w-40 overflow-hidden rounded-2xl bg-cloud p-1.5 shadow-lg ring-1 ring-navy/10"
        >
          {OPTIONS.map((option) => {
            const selected = lang === option.code;
            return (
              <button
                key={option.code}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => handleSelect(option.code)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[18px] font-semibold text-navy ${
                  selected ? 'bg-sky/60' : 'hover:bg-sky/30'
                }`}
              >
                <span>{option.label}</span>
                {selected && <Check className="h-4 w-4 text-navy" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
