import { useState } from 'react';
import { INSIGHT_CARDS, LIFE_PULSE_30DAY, LIFE_PULSE_HISTORY, type InsightCard } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import type { ViewId } from '@/types';
import { cn } from '@/utils/cn';

interface InsightsViewProps {
  onNavigate: (view: ViewId) => void;
}

const TYPE_META: Record<InsightCard['type'], { label: string; bg: string; border: string; text: string; iconBg: string }> = {
  celebration: { label: 'Celebration', bg: 'bg-olive-50', border: 'border-olive-300', text: 'text-olive-500', iconBg: 'bg-olive-100' },
  positive: { label: 'Positive pattern', bg: 'bg-saffron-50', border: 'border-saffron-200', text: 'text-saffron-500', iconBg: 'bg-saffron-50' },
  observation: { label: 'Observation', bg: 'bg-terracotta-50', border: 'border-terracotta-300', text: 'text-terracotta-500', iconBg: 'bg-terracotta-50' },
  suggestion: { label: 'Gentle suggestion', bg: 'bg-ivory-200', border: 'border-ivory-400', text: 'text-charcoal-200', iconBg: 'bg-ivory-200' },
};

const TREND_META = {
  up: { icon: 'TrendingUp', color: 'text-olive-400', label: 'improving' },
  down: { icon: 'TrendingUp', color: 'text-terracotta-400', label: 'declining' },
  steady: { icon: 'Minus', color: 'text-charcoal-100', label: 'steady' },
};

export function InsightsView({ onNavigate }: InsightsViewProps) {
  const [filter, setFilter] = useState<'all' | InsightCard['type']>('all');

  const filtered = filter === 'all' ? INSIGHT_CARDS : INSIGHT_CARDS.filter((c) => c.type === filter);
  const filters: { id: 'all' | InsightCard['type']; label: string }[] = [
    { id: 'all', label: 'All insights' },
    { id: 'celebration', label: 'Celebrations' },
    { id: 'positive', label: 'Positive' },
    { id: 'observation', label: 'Observations' },
    { id: 'suggestion', label: 'Suggestions' },
  ];

  const avgScore = Math.round(LIFE_PULSE_30DAY.reduce((s, w) => s + w.score, 0) / LIFE_PULSE_30DAY.length);
  const prevAvg = 11;
  const scoreTrend = avgScore > prevAvg ? 'up' : avgScore < prevAvg ? 'down' : 'steady';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Wellbeing Insights" subtitle="Gentle patterns NEST has noticed in your days." icon="✦" />

      {/* Overview card */}
      <Card className="mb-6 !p-6 bg-gradient-to-br from-olive-50 via-ivory-100 to-saffron-50 border-olive-200">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-olive-300 to-olive-400 flex items-center justify-center shrink-0 shadow-soft">
            <Icon name="Brain" size={28} className="text-white" />
          </div>
          <div className="flex-1">
            <h2 className="nest-title text-xl text-charcoal-300 mb-1">Your wellbeing, understood</h2>
            <p className="text-charcoal-100 text-sm">I look at your Life Pulse check-ins, daily routines, and activities to find patterns. These are gentle observations — never judgments. You are always doing your best.</p>
          </div>
        </div>
      </Card>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <Card className="!p-4 text-center">
          <p className="nest-title text-3xl text-terracotta-400">{avgScore}<span className="text-base text-charcoal-100">/16</span></p>
          <p className="text-xs text-charcoal-100 mt-1">Avg score (30 days)</p>
          <span className={cn('inline-flex items-center gap-1 text-xs font-bold mt-1', TREND_META[scoreTrend as keyof typeof TREND_META].color)}>
            <Icon name={TREND_META[scoreTrend as keyof typeof TREND_META].icon} size={12} />
            {TREND_META[scoreTrend as keyof typeof TREND_META].label}
          </span>
        </Card>
        <Card className="!p-4 text-center">
          <p className="nest-title text-3xl text-olive-400">12</p>
          <p className="text-xs text-charcoal-100 mt-1">Check-ins this month</p>
        </Card>
        <Card className="!p-4 text-center">
          <p className="nest-title text-3xl text-saffron-400">5</p>
          <p className="text-xs text-charcoal-100 mt-1">Active days this week</p>
        </Card>
        <Card className="!p-4 text-center">
          <p className="nest-title text-3xl text-terracotta-400">3</p>
          <p className="text-xs text-charcoal-100 mt-1">Scams spotted</p>
        </Card>
      </div>

      {/* Trend chart */}
      <Card className="mb-6 !p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="nest-title text-xl text-charcoal-300">Your wellbeing over time</h3>
          <span className="text-sm text-charcoal-100">Last 4 weeks</span>
        </div>
        {/* Multi-dimension radar-like bars */}
        <div className="space-y-3">
          {LIFE_PULSE_30DAY.map((week) => {
            const maxScore = 20;
            const dimensions = [
              { label: 'Mood', value: week.mood, max: 4, color: 'bg-terracotta-400' },
              { label: 'Body', value: week.body, max: 4, color: 'bg-saffron-300' },
              { label: 'Sleep', value: week.sleep, max: 4, color: 'bg-olive-300' },
              { label: 'Food', value: week.nourishment, max: 4, color: 'bg-terracotta-300' },
              { label: 'Social', value: week.social, max: 4, color: 'bg-saffron-200' },
            ];
            return (
              <div key={week.week} className="flex items-center gap-3">
                <span className="text-sm font-medium text-charcoal-200 w-16 shrink-0">{week.week}</span>
                <div className="flex-1 flex gap-1">
                  {dimensions.map((d) => (
                    <div key={d.label} className="flex-1">
                      <div className="h-2 rounded-full bg-ivory-300 overflow-hidden">
                        <div
                          className={cn('h-full rounded-full transition-all duration-700', d.color)}
                          style={{ width: `${(d.value / d.max) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <span className="text-sm font-bold text-charcoal-300 w-8 text-right shrink-0">{week.score}</span>
              </div>
            );
          })}
        </div>
        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-ivory-300/50">
          {[
            { label: 'Mood', color: 'bg-terracotta-400' },
            { label: 'Body', color: 'bg-saffron-300' },
            { label: 'Sleep', color: 'bg-olive-300' },
            { label: 'Food', color: 'bg-terracotta-300' },
            { label: 'Social', color: 'bg-saffron-200' },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className={cn('w-3 h-3 rounded-full', l.color)} />
              <span className="text-xs text-charcoal-100">{l.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              'tap focus-ring rounded-full px-4 py-2.5 text-sm font-medium transition-all border-2',
              filter === f.id
                ? 'bg-terracotta-400 text-white border-terracotta-400'
                : 'bg-ivory-50 text-charcoal-200 border-ivory-300 hover:border-terracotta-200'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Insight cards */}
      <div className="space-y-4">
        {filtered.map((card, i) => {
          const meta = TYPE_META[card.type];
          return (
            <Card key={card.id} className={cn('!p-6 border-2 animate-fade-up', meta.border)} style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="flex items-start gap-4">
                <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center shrink-0', meta.iconBg)}>
                  <Icon name={card.icon} size={24} className={meta.text} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-bold', meta.bg, meta.text)}>
                      {meta.label}
                    </span>
                  </div>
                  <h3 className="nest-title text-xl text-charcoal-300 mb-2">{card.title}</h3>
                  <p className="text-charcoal-200 leading-relaxed mb-4">{card.body}</p>

                  {card.data && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                      {card.data.map((d) => {
                        const trend = TREND_META[d.trend];
                        return (
                          <div key={d.label} className="rounded-xl bg-ivory-100 p-3">
                            <p className="text-xs text-charcoal-100 mb-1">{d.label}</p>
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-charcoal-300 text-lg">{d.value}</span>
                              <Icon name={trend.icon} size={14} className={trend.color} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {card.action && (
                    <button
                      onClick={() => onNavigate(card.action!.target as ViewId)}
                      className="tap focus-ring rounded-2xl bg-terracotta-50 hover:bg-terracotta-100 border-2 border-terracotta-200 text-terracotta-500 font-semibold py-2.5 px-4 inline-flex items-center gap-2 transition-all text-sm"
                    >
                      {card.action.label}
                      <Icon name="ChevronRight" size={16} />
                    </button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* AI summary */}
      <Card className="mt-6 !p-6 bg-gradient-to-br from-terracotta-50 to-saffron-50 border-terracotta-200">
        <div className="flex items-start gap-4">
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shrink-0 shadow-warm">
            <Icon name="Bot" size={24} className="text-white" />
            <span className="absolute inset-0 rounded-2xl bg-terracotta-300/20 animate-breathe" />
          </div>
          <div>
            <h3 className="nest-title text-lg text-charcoal-300 mb-2">Sage’s summary</h3>
            <p className="text-charcoal-200 leading-relaxed">
              Meena, your overall wellbeing is trending upward. Your mood is strongest when you connect with family, and your body feels better on days you walk. Your sleep has been a little lighter lately \u2014 that is normal and will pass. You are also becoming quite skilled at spotting scams, which is wonderful. Keep checking in daily, and I will keep learning about what makes your days good.
            </p>
            <Button variant="primary" size="md" className="mt-4" onClick={() => onNavigate('life-pulse')}>
              <span className="flex items-center gap-2"><Icon name="HeartPulse" size={18} /> Do today’s check-in</span>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
