import { useState } from 'react';
import { LIFE_PULSE_CHECKS, LIFE_PULSE_HISTORY, type LifePulseCheck } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

const toneClasses: Record<string, string> = {
  terracotta: 'border-terracotta-300 bg-terracotta-50 text-terracotta-500',
  saffron: 'border-saffron-200 bg-saffron-50 text-saffron-500',
  olive: 'border-olive-200 bg-olive-50 text-olive-500',
};

export function LifePulseView() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const current = LIFE_PULSE_CHECKS[step];
  const total = LIFE_PULSE_CHECKS.length;

  const answer = (value: number) => {
    const next = [...answers, value];
    setAnswers(next);
    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const score = answers.reduce((a, b) => a + b, 0);
  const maxScore = total * 4;
  const pct = Math.round((score / maxScore) * 100);

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    const mood = score >= maxScore * 0.75 ? 'blooming' : score >= maxScore * 0.5 ? 'steady' : 'gentle';
    const moodText = mood === 'blooming' ? 'You are blooming today' : mood === 'steady' ? 'A steady, gentle day' : 'Be tender with yourself today';
    const moodColor = mood === 'blooming' ? 'olive' : mood === 'steady' ? 'saffron' : 'terracotta';

    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <PageHeader title="Life Pulse" subtitle="A simple check-in with how you are." icon="♥" />
        <Card className="text-center animate-scale-in !p-8">
          <div className={cn('inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 animate-breathe', toneClasses[moodColor])}>
            <Icon name="HeartPulse" size={40} />
          </div>
          <h2 className="nest-title text-3xl text-charcoal-300 mb-2">{moodText}</h2>
          <p className="text-charcoal-100 mb-6">Your rhythm today scored {score} out of {maxScore}.</p>

          <div className="relative h-4 rounded-full bg-ivory-300 mb-6 overflow-hidden">
            <div
              className={cn('absolute top-0 left-0 h-full rounded-full transition-all duration-1000', moodColor === 'olive' && 'bg-olive-300', moodColor === 'saffron' && 'bg-saffron-300', moodColor === 'terracotta' && 'bg-terracotta-300')}
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {LIFE_PULSE_CHECKS.map((c, i) => (
              <div key={c.label} className="rounded-2xl bg-ivory-100 p-4 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <Icon name={c.icon} size={16} className="text-charcoal-100" />
                  <span className="text-sm font-medium text-charcoal-200">{c.label}</span>
                </div>
                <p className="text-lg font-semibold text-charcoal-300">{answers[i]}/4</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" onClick={restart} fullWidth>Check again</Button>
            <Button variant="primary" onClick={() => {}} fullWidth>Save to today</Button>
          </div>
        </Card>

        <Card className="mt-6 !p-6">
          <h3 className="nest-title text-xl text-charcoal-300 mb-4">Your week at a glance</h3>
          <div className="flex items-end justify-between gap-2 h-32">
            {LIFE_PULSE_HISTORY.map((r) => {
              const h = (r.score / 16) * 100;
              return (
                <div key={r.date} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-xl bg-gradient-to-t from-terracotta-400 to-saffron-200 transition-all hover:from-terracotta-500 hover:to-saffron-300"
                      style={{ height: `${h}%` }}
                      title={`${r.score}/16`}
                    />
                  </div>
                  <span className="text-xs text-charcoal-100">{r.date}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Life Pulse" subtitle="A simple check-in with how you are." icon="♥" />
      <Card className="!p-8 animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-1.5">
            {LIFE_PULSE_CHECKS.map((_, i) => (
              <div key={i} className={cn('h-2 rounded-full transition-all', i <= step ? 'w-8 bg-terracotta-400' : 'w-2 bg-ivory-300')} />
            ))}
          </div>
          <span className="text-sm text-charcoal-100 font-medium">{step + 1} of {total}</span>
        </div>

        <CheckIn check={current} onAnswer={answer} />
      </Card>
    </div>
  );
}

function CheckIn({ check, onAnswer }: { check: LifePulseCheck; onAnswer: (v: number) => void }) {
  return (
    <div className="animate-fade-up">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-2xl bg-terracotta-50 flex items-center justify-center">
          <Icon name={check.icon} size={24} className="text-terracotta-400" />
        </div>
        <h2 className="nest-title text-2xl text-charcoal-300">{check.label}</h2>
      </div>
      <p className="text-lg text-charcoal-100 mb-6">{check.prompt}</p>
      <div className="grid grid-cols-2 gap-3">
        {check.options.map((opt) => (
          <button
            key={opt.label}
            onClick={() => onAnswer(opt.value)}
            className={cn(
              'tap focus-ring rounded-2xl p-5 border-2 text-left font-medium text-lg transition-all hover:shadow-soft',
              toneClasses[opt.tone]
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
