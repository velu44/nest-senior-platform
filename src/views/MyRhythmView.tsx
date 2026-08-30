import { useState } from 'react';
import { RHYTHM_BLOCKS, type RhythmBlock } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

const TYPE_META = {
  morning: { label: 'Morning', color: 'saffron', bg: 'bg-saffron-50', border: 'border-saffron-200', text: 'text-saffron-500', dot: 'bg-saffron-300' },
  midday: { label: 'Midday', color: 'terracotta', bg: 'bg-terracotta-50', border: 'border-terracotta-200', text: 'text-terracotta-500', dot: 'bg-terracotta-400' },
  evening: { label: 'Evening', color: 'olive', bg: 'bg-olive-50', border: 'border-olive-200', text: 'text-olive-500', dot: 'bg-olive-300' },
  night: { label: 'Night', color: 'charcoal', bg: 'bg-charcoal-300/5', border: 'border-ivory-400', text: 'text-charcoal-200', dot: 'bg-charcoal-200' },
};

export function MyRhythmView() {
  const [blocks, setBlocks] = useState(RHYTHM_BLOCKS);

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const suggestions = [
    { time: '3:00 PM', title: 'Read a chapter of your book', icon: 'BookOpen', type: 'midday' as const },
    { time: '5:30 PM', title: 'Tea with a neighbour', icon: 'Coffee', type: 'evening' as const },
    { time: '7:00 PM', title: 'Listen to old film songs', icon: 'Music', type: 'evening' as const },
  ];

  const addSuggestion = (s: { time: string; title: string; icon: string; type: RhythmBlock['type'] }) => {
    setBlocks((prev) => [...prev, { id: `r${Date.now()}`, time: s.time, title: s.title, icon: s.icon, type: s.type }]);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="My Rhythm" subtitle="Your day flows gently, with habits that suit you." icon="⏱">
        <Button variant="primary" size="md" onClick={() => {}}>
          <span className="flex items-center gap-2"><Icon name="Clock" size={18} /> Add to routine</span>
        </Button>
      </PageHeader>

      <Card className="mb-6 !p-5 bg-gradient-to-br from-saffron-50 to-ivory-100 border-saffron-200">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-saffron-300 flex items-center justify-center shrink-0">
            <Icon name="Clock" size={24} className="text-white" />
          </div>
          <div>
            <h2 className="nest-title text-xl text-charcoal-300">A rhythm that fits you</h2>
            <p className="text-charcoal-100 text-sm">NEST learns what times you like and gently suggests a routine. You can change anything.</p>
          </div>
        </div>
      </Card>

      <h2 className="nest-title text-2xl text-charcoal-300 mb-4">Today's rhythm</h2>
      <div className="relative">
        <div className="absolute left-[26px] top-2 bottom-2 w-0.5 bg-ivory-300" />
        <div className="space-y-3">
          {blocks.map((block) => {
            const meta = TYPE_META[block.type];
            return (
              <div key={block.id} className="relative flex items-center gap-4 animate-fade-up group">
                <div className={cn('relative z-10 w-13 h-13 rounded-full border-4 border-ivory-100 flex items-center justify-center shrink-0', meta.dot)} style={{ width: '52px', height: '52px' }}>
                  <Icon name={block.icon} size={20} className="text-white" />
                </div>
                <Card className={cn('flex-1 !p-4 border-l-4', meta.border)} onClick={() => {}}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-charcoal-300 text-lg leading-tight">{block.title}</p>
                      <p className="text-sm text-charcoal-100">{block.time}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={cn('rounded-full px-3 py-1 text-xs font-bold', meta.bg, meta.text)}>{meta.label}</span>
                      {block.suggested && <span className="rounded-full bg-terracotta-50 text-terracotta-500 px-2.5 py-1 text-xs font-bold">Suggested</span>}
                      <button
                        onClick={(e) => { e.stopPropagation(); removeBlock(block.id); }}
                        className="tap focus-ring w-8 h-8 rounded-lg bg-ivory-200 hover:bg-terracotta-100 hover:text-terracotta-500 flex items-center justify-center text-charcoal-100 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="nest-title text-xl text-charcoal-300 mt-8 mb-4">Gentle suggestions for you</h2>
      <div className="grid sm:grid-cols-3 gap-3">
        {suggestions.map((s, i) => {
          const meta = TYPE_META[s.type];
          return (
            <Card key={i} className={cn('!p-5 border-2', meta.border)} hover onClick={() => addSuggestion(s)}>
              <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center mb-3', meta.bg)}>
                <Icon name={s.icon} size={22} className={meta.text} />
              </div>
              <p className="font-semibold text-charcoal-300">{s.title}</p>
              <p className="text-sm text-charcoal-100 mt-0.5">{s.time}</p>
              <p className="text-sm text-terracotta-400 font-medium mt-2">Tap to add</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
