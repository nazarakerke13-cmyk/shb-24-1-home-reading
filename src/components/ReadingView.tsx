import { Eraser } from 'lucide-react';
import { lookupWord } from '../data/dictionary';
import { HighlightColor, Story } from '../types/reading';

interface ReadingViewProps {
  story: Story;
  fontSize: number;
  activeParagraph: number | null;
  markerMode: HighlightColor;
  highlights: Record<string, HighlightColor>;
  onChangeMarkerMode: (mode: HighlightColor) => void;
  onClearHighlights: () => void;
  onWordClick: (
    cleanWord: string,
    rect: { top: number; left: number; bottom: number }
  ) => void;
}

export function ReadingView({
  story,
  fontSize,
  activeParagraph,
  markerMode,
  highlights,
  onChangeMarkerMode,
  onClearHighlights,
  onWordClick,
}: ReadingViewProps) {
  const highlightedCount = Object.keys(highlights).length;

  return (
    <div className="space-y-5">
      {/* Marker Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Маркер:
          </span>
          <button
            type="button"
            onClick={() => onChangeMarkerMode('yellow')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 ${
              markerMode === 'yellow'
                ? 'border-amber-500 bg-amber-100 text-amber-950 dark:border-amber-400 dark:bg-amber-950/70 dark:text-amber-200'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" aria-hidden="true" />
            Қиын сөз
          </button>

          <button
            type="button"
            onClick={() => onChangeMarkerMode('green')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 ${
              markerMode === 'green'
                ? 'border-emerald-600 bg-emerald-100 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" aria-hidden="true" />
            Аудармаға
          </button>

          {highlightedCount > 0 && (
            <button
              type="button"
              onClick={onClearHighlights}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <Eraser className="h-3.5 w-3.5" />
              Тазалау ({highlightedCount})
            </button>
          )}
        </div>

        <span className="text-xs text-slate-500 dark:text-slate-400">
          Кез келген сөзді басып тыңдаңыз немесе белгілеңіз
        </span>
      </div>

      {/* Literary Prose */}
      <article
        className="font-reading mx-auto max-w-[68ch] space-y-4 text-slate-800 dark:text-slate-200"
        style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
      >
        {story.paragraphs.map((para, pIdx) => {
          const isActive = activeParagraph === pIdx;
          const tokens = para.split(/(\s+)/);

          return (
            <p
              key={pIdx}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                isActive
                  ? 'bg-emerald-50/90 text-slate-950 dark:bg-emerald-950/40 dark:text-slate-50'
                  : ''
              }`}
            >
              {tokens.map((part, tIdx) => {
                if (/^\s+$/.test(part)) return part;
                const clean = part.toLowerCase().replace(/[^a-z'-]/g, '');
                if (!clean) return part;

                const hl = highlights[clean];
                const inDict = Boolean(lookupWord(clean));

                let hlCls = '';
                if (hl === 'yellow') {
                  hlCls = 'bg-amber-200/75 text-slate-950 dark:bg-amber-500/35 dark:text-amber-50';
                } else if (hl === 'green') {
                  hlCls = 'bg-emerald-200/70 text-slate-950 dark:bg-emerald-500/35 dark:text-emerald-50';
                }

                return (
                  <span
                    key={`${pIdx}-${tIdx}`}
                    role="button"
                    tabIndex={0}
                    data-word-token="true"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      onWordClick(clean, {
                        top: rect.top,
                        left: rect.left,
                        bottom: rect.bottom,
                      });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const rect = e.currentTarget.getBoundingClientRect();
                        onWordClick(clean, {
                          top: rect.top,
                          left: rect.left,
                          bottom: rect.bottom,
                        });
                      }
                    }}
                    className={`cursor-pointer rounded-xs px-0.5 transition-colors hover:bg-emerald-100/80 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:hover:bg-emerald-900/50 dark:hover:text-emerald-200 ${hlCls} ${
                      inDict
                        ? 'underline decoration-emerald-600/60 decoration-dotted underline-offset-4 dark:decoration-emerald-400/60'
                        : ''
                    }`}
                  >
                    {part}
                  </span>
                );
              })}
            </p>
          );
        })}
      </article>
    </div>
  );
}
