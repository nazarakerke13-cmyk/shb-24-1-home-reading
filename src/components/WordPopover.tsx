import { useEffect, useRef } from 'react';
import { Bookmark, Check, Highlighter, Volume2, X } from 'lucide-react';
import { DictEntry, HighlightColor } from '../types/reading';

interface WordPopoverProps {
  word: string | null;
  entry: DictEntry | null;
  anchorRect: { top: number; left: number; bottom: number } | null;
  isSaved: boolean;
  currentHighlight: HighlightColor | undefined;
  activeMarker: HighlightColor;
  onClose: () => void;
  onSpeak: (word: string) => void;
  onToggleHighlight: (word: string) => void;
  onToggleSave: (word: string, entry: DictEntry | null) => void;
}

export function WordPopover({
  word,
  entry,
  anchorRect,
  isSaved,
  currentHighlight,
  activeMarker,
  onClose,
  onSpeak,
  onToggleHighlight,
  onToggleSave,
}: WordPopoverProps) {
  const popRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!word) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-word-token="true"]')) return;
      if (popRef.current && !popRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [word, onClose]);

  if (!word || !anchorRect) return null;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
  const cardWidth = Math.min(310, vw - 24);
  const left = Math.max(12, Math.min(anchorRect.left, vw - cardWidth - 12));
  const preferBelow = anchorRect.bottom + 205 < vh;
  const top = preferBelow
    ? anchorRect.bottom + 8
    : Math.max(12, anchorRect.top - 190);

  return (
    <div
      ref={popRef}
      role="dialog"
      aria-label={`${word} сөздік карточкасы`}
      style={{ top: `${top}px`, left: `${left}px`, width: `${cardWidth}px` }}
      className="fixed z-50 rounded-xl border border-emerald-700/40 bg-white p-4 shadow-lg dark:border-emerald-500/50 dark:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            {word}
          </div>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono-ipa text-emerald-700 dark:text-emerald-400">
              {entry ? entry.ipa : '/.../'}
            </span>
            {entry?.pos && (
              <>
                <span aria-hidden="true">·</span>
                <span>{entry.pos}</span>
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Жабу"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
        {entry
          ? entry.kk
          : 'Негізгі сөздікте жоқ — маркерлеп немесе сақтап қоюға болады'}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onSpeak(word)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Тыңдау
        </button>

        <button
          type="button"
          onClick={() => onToggleHighlight(word)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 ${
            currentHighlight === 'yellow'
              ? 'border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
              : currentHighlight === 'green'
              ? 'border-emerald-400 bg-emerald-100 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
              : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
          }`}
          title={
            currentHighlight
              ? 'Маркерді алу'
              : activeMarker === 'yellow'
              ? 'Қиын сөз ретінде белгілеу'
              : 'Аудармаға белгілеу'
          }
        >
          <Highlighter className="h-3.5 w-3.5" />
          {currentHighlight ? 'Алу' : 'Белгілеу'}
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(word, entry)}
          className={`ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 ${
            isSaved
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
          }`}
        >
          {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
          {isSaved ? 'Сақталды' : 'Сақтау'}
        </button>
      </div>
    </div>
  );
}
