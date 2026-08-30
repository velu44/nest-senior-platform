import { useState } from 'react';
import { MEMORIES, type MemoryEntry } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

const CATEGORIES = ['All', ...Array.from(new Set(MEMORIES.map((m) => m.category)))];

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

export function MemoryLaneView() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<MemoryEntry | null>(null);
  const [playing, setPlaying] = useState(false);

  const filtered = category === 'All' ? MEMORIES : MEMORIES.filter((m) => m.category === category);
  const sorted = [...filtered].sort((a, b) => (a.year === 'Always' ? 1 : b.year === 'Always' ? -1 : parseInt(b.year) - parseInt(a.year)));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Memory Lane" subtitle="Your photos, voice stories and life timeline." icon="✦">
        <Button variant="secondary" size="md" onClick={() => {}}>
          <span className="flex items-center gap-2"><Icon name="Images" size={18} /> Add a memory</span>
        </Button>
      </PageHeader>

      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn(
              'tap focus-ring rounded-full px-4 py-2.5 text-sm font-medium transition-all border-2',
              category === c
                ? 'bg-terracotta-400 text-white border-terracotta-400'
                : 'bg-ivory-50 text-charcoal-200 border-ivory-300 hover:border-terracotta-200'
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((m, i) => (
          <Card key={m.id} hover onClick={() => { setSelected(m); setPlaying(false); }} className="!p-0 overflow-hidden animate-fade-up" >
            <div className={cn('aspect-[4/3] bg-gradient-to-br relative', PHOTO_GRADIENTS[m.photo] ?? 'from-ivory-300 to-ivory-200')}>
              <div className="absolute inset-0 flex items-center justify-center">
                <Icon name="Images" size={36} className="text-white/70" />
              </div>
              {m.voiceStory && (
                <div className="absolute top-3 right-3 bg-white/90 rounded-full px-3 py-1.5 flex items-center gap-1.5">
                  <Icon name="MessageCircle" size={14} className="text-terracotta-400" />
                  <span className="text-xs font-semibold text-charcoal-300">Voice story</span>
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal-400/80 to-transparent p-4">
                <p className="text-white font-semibold text-lg leading-tight">{m.title}</p>
                <p className="text-white/80 text-sm">{m.year}</p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-charcoal-200 text-sm italic">"{m.caption}"</p>
              <span className="inline-block mt-2 text-xs font-medium text-terracotta-400 bg-terracotta-50 rounded-full px-3 py-1">{m.category}</span>
            </div>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-charcoal-400/60 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <Card className="relative max-w-lg w-full !p-0 overflow-hidden animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className={cn('aspect-video bg-gradient-to-br relative', PHOTO_GRADIENTS[selected.photo] ?? 'from-ivory-300 to-ivory-200')}>
              <div className="absolute inset-0 flex items-center justify-center">
                <Icon name="Images" size={48} className="text-white/70" />
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-charcoal-300 tap focus-ring"
              >
                ✕
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal-400/80 to-transparent p-5">
                <h3 className="nest-title text-2xl text-white">{selected.title}</h3>
                <p className="text-white/80">{selected.year} · {selected.category}</p>
              </div>
            </div>
            <div className="p-6">
              <p className="text-lg text-charcoal-200 italic mb-4">"{selected.caption}"</p>
              {selected.voiceStory && (
                <div className="rounded-2xl bg-terracotta-50 border-2 border-terracotta-200 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-charcoal-300 flex items-center gap-2">
                      <Icon name="MessageCircle" size={20} className="text-terracotta-400" /> Voice story
                    </span>
                    <button
                      onClick={() => setPlaying(!playing)}
                      className="tap focus-ring w-12 h-12 rounded-full bg-terracotta-400 text-white flex items-center justify-center shadow-warm"
                    >
                      <Icon name={playing ? 'Music' : 'Phone'} size={20} />
                    </button>
                  </div>
                  {playing && (
                    <div className="flex items-end gap-1 h-10">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-terracotta-300 rounded-full animate-breathe"
                          style={{ height: `${30 + Math.sin(i * 0.8) * 40 + 30}%`, animationDelay: `${i * 0.08}s` }}
                        />
                      ))}
                    </div>
                  )}
                  {!playing && <p className="text-sm text-charcoal-100">Press play to hear Meena tell the story in her own voice.</p>}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
