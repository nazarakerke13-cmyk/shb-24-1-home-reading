import { Trash2, Volume2 } from 'lucide-react';
import { SavedWord } from '../types/reading';

interface SavedViewProps {
  savedWords: SavedWord[];
  onSpeak: (word: string) => void;
  onRemove: (word: string) => void;
}

export function SavedView({ savedWords, onSpeak, onRemove }: SavedViewProps) {
  if (savedWords.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Сақталған сөздер жоқ.
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Мәтіндегі сөзді немесе «Сөздік» бөліміндегі «Сақтау» түймесін басыңыз.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {savedWords.map((item) => (
        <div
          key={item.word}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                {item.storyTitle && (
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {item.storyTitle}
                  </div>
                )}
                <h3 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
                  {item.word}
                </h3>
                <div className="font-mono-ipa mt-0.5 text-xs text-emerald-700 dark:text-emerald-400">
                  {item.ipa}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSpeak(item.word)}
                  aria-label={`${item.word} тыңдау`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(item.word)}
                  aria-label={`${item.word} өшіру`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-rose-800 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
              {item.kk}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
