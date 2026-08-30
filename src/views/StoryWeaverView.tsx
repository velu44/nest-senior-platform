import { useState, useEffect, useRef } from 'react';
import { STORY_THEMES, STORY_CHAPTERS, MEMORIES, type StoryTheme, type StoryChapter } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { VoiceButton } from '@/components/VoiceButton';
import { useApp } from '@/context/AppContext';
import { cn } from '@/utils/cn';

const PHOTO_GRADIENTS: Record<string, string> = {
  wedding: 'from-terracotta-300 to-saffron-200',
  house: 'from-olive-200 to-olive-100',
  baby: 'from-saffron-200 to-terracotta-100',
  kerala: 'from-olive-300 to-olive-100',
  diwali: 'from-saffron-300 to-terracotta-200',
  pickle: 'from-terracotta-200 to-saffron-100',
  garden: 'from-olive-300 to-olive-50',
  graduation: 'from-charcoal-100 to-charcoal-200',
};

type Phase = 'select' | 'weaving' | 'reading';

export function StoryWeaverView() {
  const { settings } = useApp();
  const [phase, setPhase] = useState<Phase>('select');
  const [theme, setTheme] = useState<StoryTheme | null>(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [narrating, setNarrating] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const cancelRef = useRef(false);

  const chapters = theme ? STORY_CHAPTERS[theme.id] ?? [] : [];

  const startWeaving = (t: StoryTheme) => {
    setTheme(t);
    setPhase('weaving');
    setChapterIdx(0);
    setDisplayedText('');
    setTimeout(() => setPhase('reading'), 2400);
  };

  const currentChapter: StoryChapter | undefined = chapters[chapterIdx];

  // Typewriter effect for chapter text
  useEffect(() => {
    if (phase !== 'reading' || !currentChapter) return;
    cancelRef.current = false;
    setDisplayedText('');
    const words = currentChapter.text.split(' ');
    let i = 0;
    const interval = setInterval(() => {
      if (cancelRef.current) { clearInterval(interval); return; }
      if (i >= words.length) { clearInterval(interval); return; }
      setDisplayedText((prev) => (prev ? prev + ' ' : '') + words[i]);
      i++;
    }, 80);
    return () => { cancelRef.current = true; clearInterval(interval); };
  }, [phase, chapterIdx, currentChapter]);

  const narrate = (text: string) => {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-IN';
      u.rate = 0.85;
      u.pitch = 0.95;
      window.speechSynthesis.speak(u);
      setNarrating(true);
      u.onend = () => setNarrating(false);
    } catch { /* ignore */ }
  };

  const stopNarrate = () => {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    setNarrating(false);
  };

  const nextChapter = () => {
    stopNarrate();
    if (chapterIdx + 1 < chapters.length) setChapterIdx(chapterIdx + 1);
  };

  const prevChapter = () => {
    stopNarrate();
    if (chapterIdx > 0) setChapterIdx(chapterIdx - 1);
  };

  const reset = () => {
    stopNarrate();
    setPhase('select');
    setTheme(null);
    setChapterIdx(0);
    setDisplayedText('');
  };

  // Theme selection
  if (phase === 'select') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <PageHeader title="Story Weaver" subtitle="Your memories, woven into beautiful stories by AI." icon="✦" />

        <Card className="mb-6 !p-6 bg-gradient-to-br from-terracotta-50 via-saffron-50 to-ivory-100 border-terracotta-200">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shrink-0 shadow-warm">
              <Icon name="PenTool" size={28} className="text-white" />
            </div>
            <div>
              <h2 className="nest-title text-xl text-charcoal-300 mb-1">Every life is a story worth telling</h2>
              <p className="text-charcoal-100">Pick a theme and I will weave your photos and voice stories into a narrated tale — chapter by chapter, in your own words. You can listen along as the story unfolds.</p>
            </div>
          </div>
        </Card>

        <h2 className="nest-title text-2xl text-charcoal-300 mb-4">Choose a story to weave</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {STORY_THEMES.map((t) => {
            const memoryCount = t.memories.length;
            const voiceCount = t.memories.filter((id) => MEMORIES.find((m) => m.id === id)?.voiceStory).length;
            return (
              <Card key={t.id} hover onClick={() => startWeaving(t)} className="!p-0 overflow-hidden animate-fade-up group">
                <div className={cn('h-32 bg-gradient-to-br relative flex items-center justify-center', t.gradient)}>
                  <Icon name={t.icon} size={40} className="text-white/80" />
                  <div className="absolute bottom-2 right-2 flex gap-1.5">
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-charcoal-300 flex items-center gap-1">
                      <Icon name="Images" size={12} /> {memoryCount}
                    </span>
                    {voiceCount > 0 && (
                      <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-terracotta-400 flex items-center gap-1">
                        <Icon name="Mic" size={12} /> {voiceCount}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="nest-title text-xl text-charcoal-300">{t.title}</h3>
                  <p className="text-charcoal-100 text-sm mt-1">{t.description}</p>
                  <p className="text-sm text-terracotta-400 font-medium mt-3 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Weave this story <Icon name="ChevronRight" size={16} />
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // Weaving animation
  if (phase === 'weaving') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <PageHeader title="Story Weaver" subtitle="Weaving your memories into a story…" icon="✦" />
        <Card className="!p-12 text-center">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-terracotta-400 to-saffron-300 animate-breathe" />
            <div className="absolute inset-2 rounded-full bg-ivory-50 flex items-center justify-center">
              <Icon name="PenTool" size={32} className="text-terracotta-400" />
            </div>
          </div>
          <h2 className="nest-title text-2xl text-charcoal-300 mb-3">Weaving your story…</h2>
          <p className="text-charcoal-100 mb-6">I am gathering your memories, finding the threads, and composing the chapters.</p>
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full bg-terracotta-400 animate-breathe"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            ))}
          </div>
          <div className="mt-8 space-y-2 max-w-xs mx-auto">
            {['Gathering memories', 'Finding connections', 'Composing chapters'].map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-2 text-sm text-charcoal-200 animate-fade-up justify-center"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <Icon name="CheckCircle2" size={16} className="text-olive-400" />
                {step}
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // Reading phase
  if (!theme || !currentChapter) return null;
  const memory = currentChapter.memoryId ? MEMORIES.find((m) => m.id === currentChapter.memoryId) : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title={theme.title} subtitle="A story woven from your memories." icon="✦">
        <Button variant="secondary" size="md" onClick={reset}>
          <span className="flex items-center gap-2"><Icon name="ChevronLeft" size={18} /> New story</span>
        </Button>
      </PageHeader>

      {/* Chapter progress */}
      <div className="flex items-center gap-2 mb-6">
        {chapters.map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-2 rounded-full transition-all',
              i === chapterIdx ? 'flex-1 bg-terracotta-400' : i < chapterIdx ? 'w-8 bg-olive-300' : 'w-2 bg-ivory-300'
            )}
          />
        ))}
      </div>

      {/* Chapter card */}
      <Card className={cn('!p-0 overflow-hidden animate-scale-in')}>
        {/* Visual header */}
        {memory && (
          <div className={cn('h-48 bg-gradient-to-br relative flex items-center justify-center', PHOTO_GRADIENTS[memory.photo] ?? 'from-ivory-300 to-ivory-200')}>
            <Icon name="Images" size={42} className="text-white/60" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal-400/70 to-transparent p-5">
              <p className="text-white font-semibold text-lg">{memory.title}</p>
              <p className="text-white/80 text-sm">{memory.year} · {memory.category}</p>
            </div>
          </div>
        )}

        {/* Chapter content */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Icon name="Quote" size={20} className="text-terracotta-400" />
            <span className="text-sm font-bold text-charcoal-100">Chapter {chapterIdx + 1} of {chapters.length}</span>
          </div>
          <h2 className="nest-title text-2xl text-charcoal-300 mb-5">{currentChapter.title}</h2>

          <p className="text-lg text-charcoal-300 leading-relaxed min-h-[120px]">
            {displayedText}
            {displayedText.length < currentChapter.text.length && (
              <span className="inline-block w-1.5 h-6 bg-terracotta-400 ml-1 animate-pulse align-middle" />
            )}
          </p>

          {/* Narration controls */}
          {displayedText.length >= currentChapter.text.length && (
            <div className="mt-6 flex items-center gap-4 animate-fade-up">
              <button
                onClick={() => narrating ? stopNarrate() : narrate(currentChapter.text)}
                className={cn(
                  'tap focus-ring w-12 h-12 rounded-full flex items-center justify-center transition-all shrink-0',
                  narrating ? 'bg-terracotta-400 text-white shadow-warm' : 'bg-terracotta-50 text-terracotta-400 border-2 border-terracotta-200'
                )}
                aria-label={narrating ? 'Stop narration' : 'Read aloud'}
              >
                <Icon name={narrating ? 'Square' : 'Mic'} size={20} />
              </button>
              <div className="flex-1">
                {narrating ? (
                  <div className="flex items-end gap-1 h-8">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-terracotta-300 rounded-full animate-breathe"
                        style={{ height: `${20 + Math.abs(Math.sin(i * 0.6)) * 60}%`, animationDelay: `${i * 0.05}s` }}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-charcoal-100">Tap to hear this chapter read aloud</p>
                )}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-5 gap-3">
        <Button
          variant="secondary"
          size="md"
          onClick={prevChapter}
          disabled={chapterIdx === 0}
        >
          <span className="flex items-center gap-2"><Icon name="ChevronLeft" size={18} /> Previous</span>
        </Button>
        <span className="text-sm font-semibold text-charcoal-100">{chapterIdx + 1} / {chapters.length}</span>
        {chapterIdx + 1 < chapters.length ? (
          <Button variant="primary" size="md" onClick={nextChapter}>
            <span className="flex items-center gap-2">Next chapter <Icon name="ChevronRight" size={18} /></span>
          </Button>
        ) : (
          <Button variant="olive" size="md" onClick={reset}>
            <span className="flex items-center gap-2">Finish <Icon name="CheckCircle2" size={18} /></span>
          </Button>
        )}
      </div>

      {/* Share options */}
      {chapterIdx + 1 === chapters.length && (
        <Card className="mt-5 !p-5 bg-olive-50 border-olive-200 animate-fade-up">
          <div className="flex items-center gap-3 mb-3">
            <Icon name="Users" size={20} className="text-olive-400" />
            <p className="font-semibold text-charcoal-300">Share this story with your family</p>
          </div>
          <p className="text-sm text-charcoal-100 mb-4">This story was woven from your memories. Your family would love to read it.</p>
          <div className="flex gap-3">
            <Button variant="olive" size="md" fullWidth>Share with family</Button>
            <Button variant="secondary" size="md" fullWidth>Save to Memory Lane</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
