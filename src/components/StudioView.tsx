import { useEffect, useState } from 'react';
import { CheckCircle2, Save, Volume2, XCircle } from 'lucide-react';
import { Story, TransformMethod } from '../types/reading';

interface StudioViewProps {
  story: Story;
  initialNote: string;
  onSaveNote: (storyId: string, content: string) => void;
  onSpeakText: (text: string) => void;
}

const METHOD_LABELS: Record<TransformMethod, string> = {
  transcription: 'Транскрипция / Транслитерация',
  calque: 'Калькалау',
  'word-order': 'Сөз тәртібін өзгерту',
  explicatory: 'Түсіндірме аударма',
};

export function StudioView({
  story,
  initialNote,
  onSaveNote,
  onSpeakText,
}: StudioViewProps) {
  const [text, setText] = useState(initialNote);
  const [status, setStatus] = useState<string>(
    initialNote ? 'Бұрын сақталған аударма жүктелді' : ''
  );

  const [choice, setChoice] = useState<TransformMethod>('transcription');
  const [transformChecked, setTransformChecked] = useState(false);

  useEffect(() => {
    setText(initialNote);
    setStatus(initialNote ? 'Бұрын сақталған аударма жүктелді' : '');
    setTransformChecked(false);
    setChoice('transcription');
  }, [story.id, initialNote]);

  const handleSave = () => {
    onSaveNote(story.id, text);
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setStatus(`Сақталды ✓ · ${hh}:${mm}`);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const isTransformRight = choice === story.transform.method;

  return (
    <div className="space-y-6">
      {/* Side-by-side Bilingual Workspace */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Source EN */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Түпнұсқа (EN)
            </strong>
            <span className="font-mono-ipa text-xs text-slate-500 dark:text-slate-400">
              {story.paragraphs.length} абзац
            </span>
          </div>

          <div className="font-reading mt-3 max-h-[380px] space-y-3 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {story.paragraphs.map((p, idx) => (
              <div
                key={idx}
                className="group flex items-start justify-between gap-2 rounded-lg p-2 hover:bg-white/80 dark:hover:bg-slate-900/80"
              >
                <p className="flex-1">{p}</p>
                <button
                  type="button"
                  onClick={() => onSpeakText(p)}
                  aria-label={`${idx + 1}-абзацты тыңдау`}
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Translation KK */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Сіздің әдеби аудармаңыз (KK)
            </strong>
            <span className="font-mono-ipa text-xs text-slate-500 dark:text-slate-400">
              {wordCount} сөз · {text.length} таңба
            </span>
          </div>

          <textarea
            rows={12}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setStatus('Өзгерістер сақталмаған');
            }}
            placeholder="Трансформацияларды қолданып қазақша аударыңыз..."
            className="mt-3 w-full flex-1 rounded-xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Save className="h-3.5 w-3.5" />
              Сақтау
            </button>
            {status && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {status}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* WorldSkills Transformation Trainer */}
      <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          WorldSkills Трансформация тренажері
        </h3>
        <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">
          <strong>Мысал:</strong> {story.transform.sentence}{' '}
          <span className="text-xs text-slate-500 dark:text-slate-400">
            ({story.transform.hint})
          </span>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Аударма тәсілін таңдау"
            value={choice}
            onChange={(e) => {
              setChoice(e.target.value as TransformMethod);
              setTransformChecked(false);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="transcription">Транскрипция / Транслитерация</option>
            <option value="calque">Калькалау</option>
            <option value="word-order">Сөз тәртібін өзгерту</option>
            <option value="explicatory">Түсіндірме аударма</option>
          </select>

          <button
            type="button"
            onClick={() => setTransformChecked(true)}
            className="inline-flex items-center rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Тексеру
          </button>

          {transformChecked && (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                isTransformRight
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {isTransformRight ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Дұрыс тәсіл!
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" />
                  Басқа тәсіл: {METHOD_LABELS[story.transform.method]}
                </>
              )}
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
