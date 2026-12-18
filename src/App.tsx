import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Download,
  Moon,
  Search,
  Square,
  Sun,
  Volume2,
} from 'lucide-react';
import { STORIES } from './data/stories';
import { lookupWord } from './data/dictionary';
import {
  DictEntry,
  HighlightColor,
  SavedWord,
  Semester,
} from './types/reading';
import { speakParagraphs, speakText, stopSpeaking } from './utils/speech';
import { ReadingView } from './components/ReadingView';
import { StudioView } from './components/StudioView';
import { VocabView } from './components/VocabView';
import { QuizView } from './components/QuizView';
import { GamesView } from './components/GamesView';
import { SavedView } from './components/SavedView';
import { WordPopover } from './components/WordPopover';
import { StorySceneShowcase } from './components/StorySceneShowcase';

type TabKey = 'read' | 'studio' | 'vocab' | 'quiz' | 'games' | 'saved';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    readStorage<'light' | 'dark'>('hr_theme', 'light')
  );
  const [studentName, setStudentName] = useState<string>(() =>
    readStorage<string>('hr_student', '')
  );
  const [fontSize, setFontSize] = useState<number>(() =>
    readStorage<number>('hr_font_size', 18)
  );
  const [rate, setRate] = useState<number>(() =>
    readStorage<number>('hr_speech_rate', 1)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [semFilter, setSemFilter] = useState<'all' | Semester>('all');
  const [activeStoryId, setActiveStoryId] = useState<string>(() =>
    readStorage<string>('hr_active_story', STORIES[0].id)
  );
  const [activeTab, setActiveTab] = useState<TabKey>('read');
  const [markerMode, setMarkerMode] = useState<HighlightColor>('yellow');

  const [doneIds, setDoneIds] = useState<string[]>(() =>
    readStorage<string[]>('hr_done', [])
  );
  const [savedWords, setSavedWords] = useState<SavedWord[]>(() =>
    readStorage<SavedWord[]>('hr_saved', [])
  );
  const [notesByStory, setNotesByStory] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>('hr_notes', {})
  );
  const [highlightsByStory, setHighlightsByStory] = useState<
    Record<string, Record<string, HighlightColor>>
  >(() => readStorage<Record<string, Record<string, HighlightColor>>>('hr_hl', {}));

  // Audio narration state
  const [isSpeakingStory, setIsSpeakingStory] = useState(false);
  const [activeParagraph, setActiveParagraph] = useState<number | null>(null);
  const narrationCancelledRef = useRef(false);

  // Word popover state
  const [popoverWord, setPopoverWord] = useState<string | null>(null);
  const [popoverRect, setPopoverRect] = useState<{
    top: number;
    left: number;
    bottom: number;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('hr_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('hr_student', JSON.stringify(studentName));
  }, [studentName]);

  useEffect(() => {
    localStorage.setItem('hr_font_size', JSON.stringify(fontSize));
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('hr_speech_rate', JSON.stringify(rate));
  }, [rate]);

  useEffect(() => {
    localStorage.setItem('hr_active_story', JSON.stringify(activeStoryId));
  }, [activeStoryId]);

  useEffect(() => {
    localStorage.setItem('hr_done', JSON.stringify(doneIds));
  }, [doneIds]);

  useEffect(() => {
    localStorage.setItem('hr_saved', JSON.stringify(savedWords));
  }, [savedWords]);

  useEffect(() => {
    localStorage.setItem('hr_notes', JSON.stringify(notesByStory));
  }, [notesByStory]);

  useEffect(() => {
    localStorage.setItem('hr_hl', JSON.stringify(highlightsByStory));
  }, [highlightsByStory]);

  const stopStoryAudio = useCallback(() => {
    narrationCancelledRef.current = true;
    stopSpeaking();
    setIsSpeakingStory(false);
    setActiveParagraph(null);
  }, []);

  useEffect(() => {
    return () => {
      narrationCancelledRef.current = true;
      stopSpeaking();
    };
  }, []);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (semFilter !== 'all' && story.semester !== semFilter) return false;
      if (!q) return true;
      return (
        story.title.toLowerCase().includes(q) ||
        story.author.toLowerCase().includes(q) ||
        story.topic.toLowerCase().includes(q) ||
        story.semester.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, semFilter]);

  const activeStory = useMemo(
    () => STORIES.find((s) => s.id === activeStoryId) || STORIES[0],
    [activeStoryId]
  );

  const doneSet = useMemo(() => new Set(doneIds), [doneIds]);
  const savedWordsSet = useMemo(
    () => new Set(savedWords.map((w) => w.word)),
    [savedWords]
  );

  const currentHighlights = useMemo(
    () => highlightsByStory[activeStory.id] || {},
    [highlightsByStory, activeStory.id]
  );

  const progressPercent =
    STORIES.length > 0 ? Math.round((doneIds.length / STORIES.length) * 100) : 0;

  const handleSelectStory = (storyId: string) => {
    stopStoryAudio();
    setPopoverWord(null);
    setActiveStoryId(storyId);
  };

  const handleSpeakStory = () => {
    narrationCancelledRef.current = false;
    setIsSpeakingStory(true);
    setActiveTab('read');
    speakParagraphs(
      activeStory.paragraphs,
      rate,
      (idx) => {
        setActiveParagraph(idx);
        if (idx === null) {
          setIsSpeakingStory(false);
        }
      },
      () => narrationCancelledRef.current
    );
  };

  const handleSpeakText = (text: string) => {
    narrationCancelledRef.current = true;
    setIsSpeakingStory(false);
    setActiveParagraph(null);
    speakText(text, rate);
  };

  const handleToggleDone = () => {
    setDoneIds((prev) =>
      prev.includes(activeStory.id)
        ? prev.filter((id) => id !== activeStory.id)
        : [...prev, activeStory.id]
    );
  };

  const handleToggleHighlight = (word: string) => {
    const clean = word.toLowerCase();
    setHighlightsByStory((prev) => {
      const storyMap = { ...(prev[activeStory.id] || {}) };
      if (storyMap[clean] === markerMode) {
        delete storyMap[clean];
      } else {
        storyMap[clean] = markerMode;
      }
      return { ...prev, [activeStory.id]: storyMap };
    });
  };

  const handleClearHighlights = () => {
    setHighlightsByStory((prev) => {
      const next = { ...prev };
      delete next[activeStory.id];
      return next;
    });
  };

  const handleToggleSaveWord = (word: string, entry: DictEntry | null) => {
    const clean = word.toLowerCase();
    setSavedWords((prev) => {
      if (prev.some((w) => w.word === clean)) {
        return prev.filter((w) => w.word !== clean);
      }
      const next: SavedWord = {
        word: clean,
        ipa: entry?.ipa || '/.../',
        kk: entry?.kk || 'аударма',
        storyTitle: activeStory.title,
      };
      return [next, ...prev];
    });
  };

  const handleRemoveSavedWord = (word: string) => {
    setSavedWords((prev) => prev.filter((w) => w.word !== word));
  };

  const handleSaveNote = (storyId: string, content: string) => {
    setNotesByStory((prev) => ({ ...prev, [storyId]: content }));
  };

  const handleExportCsv = () => {
    const rows = [
      ['Student', 'Semester', 'Story', 'Done', 'Translation / Notes'],
      ...STORIES.map((s) => [
        studentName.trim() || 'Student',
        s.semester,
        s.title,
        doneSet.has(s.id) ? 'Yes' : 'No',
        (notesByStory[s.id] || '').replace(/"/g, '""'),
      ]),
    ];
    const csv =
      '\uFEFF' +
      rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shb-24-1-report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isCurrentDone = doneSet.has(activeStory.id);
  const popoverEntry = popoverWord ? lookupWord(popoverWord) : null;

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'read', label: 'Мәтін' },
    { key: 'studio', label: 'Аударма студиясы' },
    { key: 'vocab', label: 'Сөздік' },
    { key: 'quiz', label: 'Тест' },
    { key: 'games', label: 'Ойындар & Blitz' },
    { key: 'saved', label: `Сақталған (${savedWords.length})` },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex min-h-16 max-w-[1380px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-slate-50">
            ШБ-24-1 · Editorial Studio
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <input
              type="text"
              aria-label="Студент аты-жөні"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Студент аты-жөні..."
              className="h-9 w-40 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none sm:w-44 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            />

            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.max(14, s - 1))}
                aria-label="Қаріпті кішірейту"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold text-slate-700 transition-colors hover:bg-white hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.min(26, s + 1))}
                aria-label="Қаріпті үлкейту"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold text-slate-700 transition-colors hover:bg-white hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                A+
              </button>
            </div>

            <select
              aria-label="Дыбыстау жылдамдығы"
              value={String(rate)}
              onChange={(e) => setRate(Number(e.target.value))}
              className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="0.75">0.75x</option>
              <option value="1">1.0x</option>
            </select>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label="Тақырыпты ауыстыру"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
              <span className="hidden md:inline">Тақырып</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Download className="h-3.5 w-3.5" />
              CSV Есеп
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[310px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-22 lg:self-start">
          {/* Progress */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Прогресс
              </span>
              <strong className="font-mono-ipa font-semibold text-slate-900 dark:text-slate-100">
                {doneIds.length} / {STORIES.length}
              </strong>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </section>

          {/* Search, Semester Filter & Story List */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Іздеу..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <select
              aria-label="Семестр сүзгісі"
              value={semFilter}
              onChange={(e) => setSemFilter(e.target.value as 'all' | Semester)}
              className="mt-2.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="all">Барлық семестр ({STORIES.length})</option>
              <option value="V">V семестр</option>
              <option value="VI">VI семестр</option>
              <option value="VIII">VIII семестр</option>
            </select>

            <div className="mt-4 max-h-[54vh] space-y-1 overflow-y-auto pr-1">
              {filteredStories.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  Сәйкес мәтін табылмады
                </p>
              ) : (
                filteredStories.map((story) => {
                  const isActive = story.id === activeStory.id;
                  const isDone = doneSet.has(story.id);

                  return (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => handleSelectStory(story.id)}
                      className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                        isActive
                          ? 'border-emerald-600 bg-emerald-50/70 text-slate-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-slate-50'
                          : 'border-transparent bg-transparent text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate">
                          {story.semester} сем · {story.author}
                        </span>
                        {isDone && (
                          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                            <Check className="h-3 w-3" />
                            Оқылды
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold leading-snug">
                          {story.title}
                        </span>
                        {story.image && (
                          <span className="shrink-0 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                            Фото
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </section>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 space-y-4">
          {/* Story Header Card */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{activeStory.semester} семестр</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStory.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStory.topic}</span>
                </div>
                <h1 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-balance text-slate-900 sm:text-3xl dark:text-slate-50">
                  {activeStory.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSpeakStory}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSpeakingStory
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {isSpeakingStory ? 'Тыңдалуда' : 'Тыңдау'}
                </button>

                <button
                  type="button"
                  onClick={stopStoryAudio}
                  disabled={!isSpeakingStory}
                  aria-label="Тоқтату"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Square className="h-3 w-3" />
                  Тоқтату
                </button>

                <button
                  type="button"
                  onClick={handleToggleDone}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isCurrentDone
                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
                  }`}
                >
                  {isCurrentDone ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <BookOpen className="h-3.5 w-3.5" />
                  )}
                  {isCurrentDone ? 'Оқылды ✓' : 'Оқылды'}
                </button>
              </div>
            </div>
          </section>

          {/* Animated Literary Scene Showcase */}
          <StorySceneShowcase
            stories={STORIES}
            activeStory={activeStory}
            onSelectStory={handleSelectStory}
          />

          {/* Navigation Tabs */}
          <nav
            aria-label="Бөлімдер"
            className="flex items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setPopoverWord(null);
                    setActiveTab(tab.key);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Active Tab Content */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            {activeTab === 'read' && (
              <ReadingView
                story={activeStory}
                fontSize={fontSize}
                activeParagraph={activeParagraph}
                markerMode={markerMode}
                highlights={currentHighlights}
                onChangeMarkerMode={setMarkerMode}
                onClearHighlights={handleClearHighlights}
                onWordClick={(cleanWord, rect) => {
                  setPopoverWord(cleanWord);
                  setPopoverRect(rect);
                  handleSpeakText(cleanWord);
                }}
              />
            )}

            {activeTab === 'studio' && (
              <StudioView
                story={activeStory}
                initialNote={notesByStory[activeStory.id] || ''}
                onSaveNote={handleSaveNote}
                onSpeakText={handleSpeakText}
              />
            )}

            {activeTab === 'vocab' && (
              <VocabView
                vocab={activeStory.vocab}
                notes={activeStory.notes}
                savedWordsSet={savedWordsSet}
                onSpeak={handleSpeakText}
                onToggleSave={handleToggleSaveWord}
              />
            )}

            {activeTab === 'quiz' && (
              <QuizView
                storyId={activeStory.id}
                questions={activeStory.questions}
                discuss={activeStory.discuss}
                trueFalse={activeStory.trueFalse}
              />
            )}

            {activeTab === 'games' && (
              <GamesView
                storyId={activeStory.id}
                vocab={activeStory.vocab}
                onSpeak={handleSpeakText}
              />
            )}

            {activeTab === 'saved' && (
              <SavedView
                savedWords={savedWords}
                onSpeak={handleSpeakText}
                onRemove={handleRemoveSavedWord}
              />
            )}
          </section>
        </main>
      </div>

      {/* Word Popover */}
      <WordPopover
        word={popoverWord}
        entry={popoverEntry}
        anchorRect={popoverRect}
        isSaved={popoverWord ? savedWordsSet.has(popoverWord) : false}
        currentHighlight={
          popoverWord ? currentHighlights[popoverWord] : undefined
        }
        activeMarker={markerMode}
        onClose={() => setPopoverWord(null)}
        onSpeak={handleSpeakText}
        onToggleHighlight={handleToggleHighlight}
        onToggleSave={handleToggleSaveWord}
      />
    </div>
  );
}
