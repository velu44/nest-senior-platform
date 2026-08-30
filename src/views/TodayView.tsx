import { useState } from 'react';
import { TODAY_ITEMS, MEENA, type TodayItem } from '@/data/mockData';
import { Card, PageHeader } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

const SLOT_META = [
  { id: 'now' as const, label: 'Now', color: 'terracotta', hint: 'Happening soon' },
  { id: 'next' as const, label: 'Next', color: 'saffron', hint: 'Coming up today' },
  { id: 'later' as const, label: 'Later', color: 'olive', hint: 'This afternoon & evening' },
];

export function TodayView() {
  const [items, setItems] = useState(TODAY_ITEMS);

  const toggleDone = (idx: number) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)));
  };

  const completedCount = items.filter((i) => i.done).length;
  const progress = Math.round((completedCount / items.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title={MEENA.greeting} subtitle="Here is your day, simply laid out." icon="☀">
        <Card className="!p-4 flex items-center gap-3 min-w-[140px]">
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="20" fill="none" stroke="#EDE3CF" strokeWidth="4" />
              <circle
                cx="24" cy="24" r="20" fill="none" stroke="#C36A4B" strokeWidth="4"
                strokeDasharray={`${(progress / 100) * 125.6} 125.6`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-charcoal-300">{progress}%</span>
          </div>
          <div>
            <p className="font-semibold text-charcoal-300 text-sm leading-tight">{completedCount} of {items.length}</p>
            <p className="text-xs text-charcoal-100">done today</p>
          </div>
        </Card>
      </PageHeader>

      <div className="space-y-8">
        {SLOT_META.map((slot) => {
          const slotItems = items.filter((i) => i.slot === slot.id);
          return (
            <section key={slot.id} className="animate-fade-up">
              <div className="flex items-center gap-3 mb-4">
                <span className={cn(
                  'w-3 h-3 rounded-full',
                  slot.color === 'terracotta' && 'bg-terracotta-400',
                  slot.color === 'saffron' && 'bg-saffron-300',
                  slot.color === 'olive' && 'bg-olive-300',
                )} />
                <h2 className="nest-title text-2xl text-charcoal-300">{slot.label}</h2>
                <span className="text-sm text-charcoal-100">{slot.hint}</span>
              </div>
              <div className="space-y-3">
                {slotItems.map((item, i) => (
                  <TodayCard key={`${slot.id}-${i}`} item={item} color={slot.color} onToggle={() => toggleDone(items.indexOf(item))} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function TodayCard({ item, color, onToggle }: { item: TodayItem; color: string; onToggle: () => void }) {
  const colorClasses: Record<string, string> = {
    terracotta: 'border-l-terracotta-400',
    saffron: 'border-l-saffron-300',
    olive: 'border-l-olive-300',
  };
  return (
    <Card className={cn('!p-4 border-l-4 flex items-center gap-4', colorClasses[color], item.done && 'opacity-60')}>
      <button
        onClick={onToggle}
        className={cn(
          'tap focus-ring w-9 h-9 rounded-xl shrink-0 flex items-center justify-center transition-all border-2',
          item.done
            ? 'bg-olive-300 border-olive-300 text-white'
            : 'border-ivory-400 bg-ivory-50 hover:border-terracotta-300'
        )}
        aria-label={item.done ? 'Mark as not done' : 'Mark as done'}
      >
        {item.done && <Icon name="ShieldCheck" size={18} />}
      </button>
      <div className="flex-1 min-w-0">
        <p className={cn('font-semibold text-charcoal-300 text-lg', item.done && 'line-through')}>{item.title}</p>
        <p className="text-sm text-charcoal-100">{item.detail}</p>
      </div>
      <div className="text-right shrink-0">
        <div className="flex items-center gap-2 justify-end">
          <Icon name={item.icon} size={18} className="text-charcoal-100" />
          <span className="font-medium text-charcoal-200">{item.time}</span>
        </div>
      </div>
    </Card>
  );
}
