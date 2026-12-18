import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { TrueFalseItem } from '../types/reading';

interface QuizViewProps {
  storyId: string;
  questions: string[];
  discuss: string[];
  trueFalse: TrueFalseItem[];
}

export function QuizView({
  storyId,
  questions,
  discuss,
  trueFalse,
}: QuizViewProps) {
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(tfAnswers).length;
  const correctCount = trueFalse.filter(
    (tf) => tfAnswers[tf.id] === tf.answer
  ).length;

  return (
    <div key={storyId} className="space-y-8">
      {/* Section 1: Interactive True / False */}
      {trueFalse.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                01. True / False (Шын немесе Жалған)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Таңдаған сәтте жауап бірден тексеріледі
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono-ipa text-sm font-medium text-slate-700 dark:text-slate-300">
                Нәтиже: {correctCount} / {trueFalse.length}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setTfAnswers({})}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Қайта бастау
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {trueFalse.map((tf, idx) => {
              const selected = tfAnswers[tf.id];
              const hasAnswered = selected !== undefined;
              const isCorrect = selected === tf.answer;

              return (
                <div
                  key={tf.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {idx + 1}. {tf.statement}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      {[
                        { val: true, label: 'True' },
                        { val: false, label: 'False' },
                      ].map((btn) => {
                        const chosen = selected === btn.val;
                        const rightBtn = tf.answer === btn.val;
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';

                        if (hasAnswered) {
                          if (rightBtn) {
                            cls =
                              'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200';
                          } else if (chosen && !rightBtn) {
                            cls =
                              'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200';
                          }
                        }

                        return (
                          <button
                            key={String(btn.val)}
                            type="button"
                            onClick={() =>
                              setTfAnswers((prev) => ({
                                ...prev,
                                [tf.id]: btn.val,
                              }))
                            }
                            className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 ${cls}`}
                          >
                            {btn.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {hasAnswered && (
                    <div
                      className={`mt-3 flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                      <span>{tf.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 2: Textbook Comprehension Questions */}
      {questions.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            02. Мәтін бойынша сұрақтар (Questions on the text)
          </h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {questions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ol>
        </section>
      )}

      {/* Section 3: Discussion prompts */}
      {discuss.length > 0 && (
        <section className="space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            03. Талқылау тапсырмалары (Discuss the following)
          </h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {discuss.map((d, idx) => (
              <li key={idx}>{d}</li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
