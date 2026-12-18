import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { Story } from '../types/reading';
import { StorySceneArt } from './StorySceneArt';

export type SceneAnimVariant = 'ken-burns' | 'slideshow' | 'tilt' | 'static';
type StripScope = 'all' | 'photo';

interface StorySceneShowcaseProps {
  stories: Story[];
  activeStory: Story;
  onSelectStory: (storyId: string) => void;
}

const VARIANT_OPTIONS: Array<{ key: SceneAnimVariant; label: string }> = [
  { key: 'ken-burns', label: 'Кино-панорама' },
  { key: 'slideshow', label: 'Слайд-шоу' },
  { key: 'tilt', label: '3D Иілу' },
  { key: 'static', label: 'Қалыпты' },
];

export function StorySceneShowcase({
  stories,
  activeStory,
  onSelectStory,
}: StorySceneShowcaseProps) {
  const photoStories = useMemo(
    () => stories.filter((s) => Boolean(s.image)),
    [stories]
  );

  const [variant, setVariant] = useState<SceneAnimVariant>('ken-burns');
  const [stripScope, setStripScope] = useState<StripScope>('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const stripRef = useRef<HTMLDivElement | null>(null);

  const stripStories = stripScope === 'photo' ? photoStories : stories;

  // Keep slideIndex synced with active story in the full stories list
  useEffect(() => {
    const idx = stories.findIndex((s) => s.id === activeStory.id);
    if (idx !== -1) {
      setSlideIndex(idx);
    }
  }, [activeStory.id, stories]);

  // Auto-scroll active thumbnail into view in the horizontal strip
  useEffect(() => {
    if (!stripRef.current) return;
    const activeBtn = stripRef.current.querySelector<HTMLButtonElement>(
      `[data-story-thumb="${activeStory.id}"]`
    );
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeStory.id, stripScope, isExpanded]);

  // Auto-advance slideshow across all 31 themed stories (or photo stories if photo filter selected)
  useEffect(() => {
    if (variant !== 'slideshow' || !isPlaying || stripStories.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => {
        const currentDisplayed = stories[prev];
        const posInStrip = stripStories.findIndex(
          (s) => s.id === currentDisplayed?.id
        );
        const nextStripStory =
          stripStories[(posInStrip + 1) % stripStories.length];
        const nextGlobalIdx = stories.findIndex(
          (s) => s.id === nextStripStory.id
        );
        return nextGlobalIdx >= 0 ? nextGlobalIdx : 0;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [variant, isPlaying, stories, stripStories]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % stories.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + stories.length) % stories.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, stories.length]);

  if (stories.length === 0) return null;

  const displayStory =
    variant === 'slideshow'
      ? stories[slideIndex % stories.length]
      : activeStory;

  const displayIndex = stories.findIndex((s) => s.id === displayStory.id);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const getMotionClass = () => {
    if (!isPlaying || variant === 'static') return '';
    if (variant === 'ken-burns' || variant === 'slideshow') {
      return 'animate-ken-burns';
    }
    return '';
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (variant !== 'tilt' || !isPlaying) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 7).toFixed(2)),
      ry: Number((px * 9).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const scrollStrip = (dir: 'left' | 'right') => {
    if (!stripRef.current) return;
    stripRef.current.scrollBy({
      left: dir === 'left' ? -280 : 280,
      behavior: 'smooth',
    });
  };

  const renderSceneVisual = (
    story: Story,
    motionClass: string,
    isThumb = false
  ) => {
    if (story.image && !failedImages[story.id]) {
      return (
        <img
          src={story.image}
          alt={story.imageAlt || story.title}
          referrerPolicy="no-referrer"
          onError={() => handleImageError(story.id)}
          className={`h-full w-full object-cover ${motionClass}`}
        />
      );
    }
    if (story.image && failedImages[story.id]) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-800 text-slate-300">
          <BookOpen className={isThumb ? 'h-5 w-5' : 'h-8 w-8 opacity-75'} />
          {!isThumb && <span className="text-xs">{story.title}</span>}
        </div>
      );
    }
    return (
      <StorySceneArt
        storyId={story.id}
        className={`h-full w-full ${motionClass}`}
      />
    );
  };

  if (!isExpanded) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-14 overflow-hidden rounded-md border border-slate-200 bg-slate-900 shrink-0 dark:border-slate-700">
              {renderSceneVisual(activeStory, '', true)}
            </div>
            <div className="min-w-0 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-medium text-slate-800 dark:text-slate-200">
                Сахналық көрініс ({displayIndex + 1}/{stories.length})
              </span>
              <span className="hidden sm:inline">
                {' '}
                · {activeStory.imageCaption || activeStory.topic}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Eye className="h-3.5 w-3.5" />
            Көріністі ашу
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {/* Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>Тақырыптық көрініс</span>
            <span className="text-slate-400" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-ipa text-slate-500 dark:text-slate-400">
              {displayIndex + 1} / {stories.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {VARIANT_OPTIONS.map((opt) => {
              const active = variant === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setVariant(opt.key);
                    if (opt.key !== 'static') setIsPlaying(true);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}

            {variant !== 'static' && (
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Анимацияны кідірту' : 'Анимацияны қосу'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                setLightboxIndex(displayIndex >= 0 ? displayIndex : 0)
              }
              aria-label="Толық экранда көру"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Көріністі жасыру"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <EyeOff className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main Animated Literary Scene Stage */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="relative h-56 w-full overflow-hidden bg-slate-900 sm:h-72 lg:h-80"
        >
          {variant === 'slideshow' ? (
            stories.map((story, idx) => {
              const isCurrent = idx === slideIndex;
              if (!isCurrent && Math.abs(idx - slideIndex) > 1) {
                return null;
              }
              return (
                <div
                  key={story.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    isCurrent
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {renderSceneVisual(
                    story,
                    isCurrent && isPlaying ? 'animate-ken-burns' : ''
                  )}
                </div>
              );
            })
          ) : (
            <div
              key={displayStory.id}
              style={
                variant === 'tilt' && isPlaying
                  ? {
                      transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.06)`,
                      transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }
                  : undefined
              }
              className="animate-scene-enter h-full w-full"
            >
              {renderSceneVisual(displayStory, getMotionClass())}
            </div>
          )}

          {/* Measured Gradient Scrim for 4.5:1+ contrast */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/92 via-slate-950/55 to-transparent px-5 pt-14 pb-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-medium text-emerald-300">
                  {displayStory.semester} семестр · {displayStory.author}
                </div>
                <div className="font-display mt-0.5 text-lg font-bold text-white sm:text-xl">
                  {displayStory.title}
                </div>
                {displayStory.imageCaption && (
                  <p className="mt-1 text-xs text-slate-200/95">
                    {displayStory.imageCaption}
                  </p>
                )}
              </div>

              <div className="pointer-events-auto flex items-center gap-2 shrink-0">
                {displayStory.id !== activeStory.id && (
                  <button
                    type="button"
                    onClick={() => onSelectStory(displayStory.id)}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
                  >
                    Осы мәтінге өту
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(displayIndex >= 0 ? displayIndex : 0)
                  }
                  className="rounded-lg border border-white/25 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-slate-900 whitespace-nowrap shrink-0"
                >
                  Үлкейту
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filmstrip Controls & Scrollable Scenes */}
        <div className="border-t border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStripScope('all')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stripScope === 'all'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                Барлық мәтін ({stories.length})
              </button>
              <button
                type="button"
                onClick={() => setStripScope('photo')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stripScope === 'photo'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                Фото-сахналар ({photoStories.length})
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollStrip('left')}
                aria-label="Солға жылжыту"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip('right')}
                aria-label="Оңға жылжыту"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            ref={stripRef}
            className="flex gap-2.5 overflow-x-auto pb-1 scroll-smooth"
          >
            {stripStories.map((story) => {
              const globalIdx = stories.findIndex((s) => s.id === story.id);
              const isSelected = story.id === activeStory.id;
              const isShownInStage = story.id === displayStory.id;

              return (
                <button
                  key={story.id}
                  type="button"
                  data-story-thumb={story.id}
                  onClick={() => {
                    if (globalIdx >= 0) setSlideIndex(globalIdx);
                    onSelectStory(story.id);
                  }}
                  className={`group relative w-44 shrink-0 overflow-hidden rounded-lg border text-left transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                    isSelected
                      ? 'border-emerald-600 ring-1 ring-emerald-600/30 dark:border-emerald-500'
                      : isShownInStage
                      ? 'border-slate-400 dark:border-slate-600'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                    {renderSceneVisual(
                      story,
                      'transition-transform duration-500 ease-out group-hover:scale-105',
                      true
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-2">
                      <div className="truncate text-[11px] font-semibold text-white">
                        {story.title}
                      </div>
                      <div className="truncate text-[10px] text-slate-300">
                        {story.semester} · {story.author}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && stories[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Сахналық көріністі үлкейту"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-enter relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
              <div className="min-w-0">
                <div className="text-xs text-emerald-400">
                  {stories[lightboxIndex].semester} семестр ·{' '}
                  {stories[lightboxIndex].author}
                </div>
                <h2 className="font-display truncate text-base font-bold text-white sm:text-lg">
                  {stories[lightboxIndex].title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onSelectStory(stories[lightboxIndex].id);
                    setLightboxIndex(null);
                  }}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
                >
                  Мәтінді ашу
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Жабу"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition-colors hover:bg-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <div key={stories[lightboxIndex].id} className="h-full w-full">
                {renderSceneVisual(
                  stories[lightboxIndex],
                  variant !== 'static' && isPlaying ? 'animate-ken-burns' : ''
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + stories.length) % stories.length
                  )
                }
                aria-label="Алдыңғы сурет"
                className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-slate-950/70 text-white backdrop-blur-xs transition-colors hover:bg-slate-900"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % stories.length)
                }
                aria-label="Келесі сурет"
                className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-slate-950/70 text-white backdrop-blur-xs transition-colors hover:bg-slate-900"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {stories[lightboxIndex].imageCaption && (
              <div className="flex items-center justify-between border-t border-slate-800 px-5 py-3 text-xs text-slate-300">
                <span>{stories[lightboxIndex].imageCaption}</span>
                <span className="font-mono-ipa text-slate-400">
                  {lightboxIndex + 1} / {stories.length}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
