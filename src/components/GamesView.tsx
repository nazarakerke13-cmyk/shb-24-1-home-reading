import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Play,
  RotateCw,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { DICTIONARY } from '../data/dictionary';

interface GamesViewProps {
  storyId: string;
  vocab: string[];
  onSpeak: (word: string) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function GamesView({ storyId, vocab, onSpeak }: GamesViewProps) {
  // 1. Flashcards
  const [fcIndex, setFcIndex] = useState(0);
  const [fcRevealed, setFcRevealed] = useState(false);

  // 2. Matching
  const [matchRound, setMatchRound] = useState(0);
  const matchWords = useMemo(() => vocab.slice(0, 4), [vocab, matchRound]);
  const shuffledMeanings = useMemo(
    () => shuffleArray(matchWords.map((w) => ({ w, kk: DICTIONARY[w]?.kk || w }))),
    [matchWords]
  );
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);

  // 3. 10s Speed Blitz
  const allDictKeys = useMemo(() => Object.keys(DICTIONARY), []);
  const [blitzActive, setBlitzActive] = useState(false);
  const [blitzTimeLeft, setBlitzTimeLeft] = useState(10);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzBest, setBlitzBest] = useState(0);
  const [blitzTarget, setBlitzTarget] = useState<string>('');
  const [blitzOptions, setBlitzOptions] = useState<string[]>([]);
  const [blitzFinished, setBlitzFinished] = useState(false);
  const timerRef = useRef<number | null>(null);

  const pickBlitzRound = () => {
    const target = allDictKeys[Math.floor(Math.random() * allDictKeys.length)];
    const distractors = shuffleArray(allDictKeys.filter((k) => k !== target)).slice(0, 2);
    setBlitzTarget(target);
    setBlitzOptions(shuffleArray([target, ...distractors]));
  };

  useEffect(() => {
    setFcIndex(0);
    setFcRevealed(false);
    setMatchSelections({});
    setMatchChecked(false);
  }, [storyId]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const startBlitz = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setBlitzActive(true);
    setBlitzFinished(false);
    setBlitzTimeLeft(10);
    setBlitzScore(0);
    pickBlitzRound();

    timerRef.current = window.setInterval(() => {
      setBlitzTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current !== null) window.clearInterval(timerRef.current);
          timerRef.current = null;
          setBlitzActive(false);
          setBlitzFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleBlitzAnswer = (chosenKey: string) => {
    if (!blitzActive) return;
    if (chosenKey === blitzTarget) {
      setBlitzScore((s) => {
        const next = s + 1;
        setBlitzBest((b) => Math.max(b, next));
        return next;
      });
    }
    pickBlitzRound();
  };

  if (vocab.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Бұл бөлімде сөздік қоры жоқ.
      </p>
    );
  }

  const currentWord = vocab[fcIndex % vocab.length];
  const currentEntry = DICTIONARY[currentWord] || {
    word: currentWord,
    ipa: '/.../',
    kk: 'аударма',
  };

  const matchCorrectCount = matchWords.filter(
    (w) => matchSelections[w] === (DICTIONARY[w]?.kk || w)
  ).length;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* 1. Flashcard */}
      <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-950/50">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              1. Флеш-карта
            </h3>
            <span className="font-mono-ipa text-xs text-slate-500 dark:text-slate-400">
              {(fcIndex % vocab.length) + 1} / {vocab.length}
            </span>
          </div>

          <div className="mt-4 min-h-[130px] rounded-xl border border-slate-200 bg-white p-5 text-center dark:border-slate-700 dark:bg-slate-900">
            <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {currentWord}
            </div>
            <div className="font-mono-ipa mt-1 text-xs text-emerald-700 dark:text-emerald-400">
              {currentEntry.ipa}
            </div>
            {fcRevealed ? (
              <p className="mt-4 border-t border-slate-100 pt-3 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-200">
                {currentEntry.kk}
              </p>
            ) : (
              <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
                •••
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFcRevealed((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCw className="h-3.5 w-3.5" />
            {fcRevealed ? 'Жабу' : 'Ашу'}
          </button>
          <button
            type="button"
            onClick={() => onSpeak(currentWord)}
            aria-label="Сөзді тыңдау"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Volume2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setFcIndex((i) => (i + 1) % vocab.length);
              setFcRevealed(false);
            }}
            className="ml-auto inline-flex items-center rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Келесі
          </button>
        </div>
      </section>

      {/* 2. Matching */}
      <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-950/50">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              2. Сәйкестендіру
            </h3>
            <button
              type="button"
              onClick={() => {
                setMatchRound((r) => r + 1);
                setMatchSelections({});
                setMatchChecked(false);
              }}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Жаңарту
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {matchWords.map((w) => {
              const expected = DICTIONARY[w]?.kk || w;
              const selected = matchSelections[w] || '';
              const isRight = selected === expected;

              return (
                <div key={w} className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {w}
                    </span>
                    {matchChecked && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium ${
                          isRight
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isRight ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Дұрыс
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" /> Қате
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <select
                    value={selected}
                    onChange={(e) => {
                      setMatchChecked(false);
                      setMatchSelections((prev) => ({
                        ...prev,
                        [w]: e.target.value,
                      }));
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <option value="">—</option>
                    {shuffledMeanings.map((opt) => (
                      <option key={opt.w} value={opt.kk}>
                        {opt.kk}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 pt-2">
          <button
            type="button"
            onClick={() => setMatchChecked(true)}
            className="inline-flex items-center rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Тексеру
          </button>
          {matchChecked && (
            <span className="font-mono-ipa text-xs font-medium text-slate-700 dark:text-slate-300">
              {matchCorrectCount} / {matchWords.length} дұрыс
            </span>
          )}
        </div>
      </section>

      {/* 3. 10s Speed Blitz */}
      <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-950/50">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              3. 10 сек Speed Blitz
            </h3>
            <strong
              className={`font-mono-ipa text-sm font-bold ${
                blitzActive && blitzTimeLeft <= 3
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {blitzTimeLeft}s
            </strong>
          </div>

          <button
            type="button"
            onClick={startBlitz}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Play className="h-3.5 w-3.5" />
            {blitzActive ? 'Қайта бастау' : 'Бастау'}
          </button>

          {blitzActive && blitzTarget && (
            <div className="mt-4 space-y-2.5">
              <div className="text-center text-xl font-bold text-slate-900 dark:text-slate-50">
                {blitzTarget}
              </div>
              <div className="space-y-2">
                {blitzOptions.map((optKey) => (
                  <button
                    key={optKey}
                    type="button"
                    onClick={() => handleBlitzAnswer(optKey)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-800 transition-colors hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:bg-emerald-950/60"
                  >
                    {DICTIONARY[optKey]?.kk}
                  </button>
                ))}
              </div>
            </div>
          )}

          {blitzFinished && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                Аяқталды!
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                10 секунд ішіндегі нәтижеңіз: <strong>{blitzScore}</strong>
              </p>
            </div>
          )}

          {!blitzActive && !blitzFinished && (
            <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
              10 секунд ішінде барынша көп сөздің аудармасын табыңыз
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
          <span className="font-mono-ipa">Ұпай: {blitzScore}</span>
          <span className="font-mono-ipa">Рекорд: {blitzBest}</span>
        </div>
      </section>
    </div>
  );
}
