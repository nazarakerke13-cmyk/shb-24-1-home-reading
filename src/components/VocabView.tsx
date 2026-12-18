import { Bookmark, Check, Volume2 } from 'lucide-react';
import { DICTIONARY } from '../data/dictionary';
import { DictEntry } from '../types/reading';

interface VocabViewProps {
  vocab: string[];
  notes: string[];
  savedWordsSet: Set<string>;
  onSpeak: (word: string) => void;
  onToggleSave: (word: string, entry: DictEntry | null) => void;
}

export function VocabView({
  vocab,
  notes,
  savedWordsSet,
  onSpeak,
  onToggleSave,
}: VocabViewProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {vocab.map((word) => {
          const entry = DICTIONARY[word] || {
            word,
            ipa: '/.../',
            kk: 'аударма',
          };
          const isSaved = savedWordsSet.has(word);

          return (
            <div
              key={word}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {word}
                    </h3>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono-ipa text-emerald-700 dark:text-emerald-400">
                        {entry.ipa}
                      </span>
                      {entry.pos && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{entry.pos}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(word)}
                    aria-label={`${word} тыңдау`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {entry.kk}
                </p>
              </div>

              <div className="mt-4 flex justify-end border-t border-slate-200/80 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onToggleSave(word, entry)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 ${
                    isSaved
                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                  {isSaved ? 'Сақталды' : 'Сақтау'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {notes.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Оқулық ескертпелері (Notes)
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {notes.map((n, idx) => (
              <li key={idx} className="leading-relaxed">
                {n}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
