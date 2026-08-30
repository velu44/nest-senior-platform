import { useState } from 'react';
import { ACADEMY_LESSONS, type AcademyLesson } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

const LEVEL_META = {
  Beginner: { color: 'olive', bg: 'bg-olive-50', text: 'text-olive-500' },
  Gentle: { color: 'saffron', bg: 'bg-saffron-50', text: 'text-saffron-500' },
  Confident: { color: 'terracotta', bg: 'bg-terracotta-50', text: 'text-terracotta-500' },
};

export function AcademyView() {
  const [lessons, setLessons] = useState(ACADEMY_LESSONS);
  const [active, setActive] = useState<AcademyLesson | null>(null);

  const completed = lessons.filter((l) => l.completed).length;
  const pct = Math.round((completed / lessons.length) * 100);

  const toggleComplete = (id: string) => {
    setLessons((prev) => prev.map((l) => (l.id === id ? { ...l, completed: !l.completed } : l)));
    setActive(null);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="NEST Academy" subtitle="Short, gentle lessons about staying safe online." icon="✦" />

      <Card className="mb-6 !p-5 bg-gradient-to-br from-olive-50 to-ivory-100 border-olive-200">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="nest-title text-xl text-charcoal-300 mb-1">Your safety journey</h2>
            <p className="text-charcoal-100">{completed} of {lessons.length} lessons complete</p>
          </div>
          <div className="relative w-16 h-16 shrink-0">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#EDE3CF" strokeWidth="5" />
              <circle cx="32" cy="32" r="26" fill="none" stroke="#7E8C5E" strokeWidth="5" strokeDasharray={`${(pct / 100) * 163.4} 163.4`} strokeLinecap="round" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-olive-500">{pct}%</span>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {lessons.map((lesson) => {
          const meta = LEVEL_META[lesson.level];
          return (
            <Card key={lesson.id} hover onClick={() => setActive(lesson)} className="!p-5 flex items-center gap-4">
              <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center shrink-0', lesson.completed ? 'bg-olive-300 text-white' : meta.bg)}>
                <Icon name={lesson.completed ? 'ShieldCheck' : lesson.icon} size={24} className={lesson.completed ? 'text-white' : meta.text} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-charcoal-300 text-lg leading-tight">{lesson.title}</h3>
                <p className="text-sm text-charcoal-100">{lesson.summary}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-bold', meta.bg, meta.text)}>{lesson.level}</span>
                  <span className="flex items-center gap-1 text-xs text-charcoal-100"><Icon name="Clock" size={14} /> {lesson.duration}</span>
                </div>
              </div>
              <div className={cn('shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center', lesson.completed ? 'border-olive-300 bg-olive-300 text-white' : 'border-ivory-400')}>
                {lesson.completed && <Icon name="ShieldCheck" size={16} />}
              </div>
            </Card>
          );
        })}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-charcoal-400/50 backdrop-blur-sm" onClick={() => setActive(null)} />
          <Card className="relative max-w-lg w-full !p-8 animate-scale-in">
            <div className="flex items-start justify-between mb-4">
              <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center', LEVEL_META[active.level].bg)}>
                <Icon name={active.icon} size={28} className={LEVEL_META[active.level].text} />
              </div>
              <button onClick={() => setActive(null)} className="tap focus-ring w-10 h-10 rounded-full bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200">✕</button>
            </div>
            <h2 className="nest-title text-2xl text-charcoal-300 mb-2">{active.title}</h2>
            <p className="text-charcoal-100 mb-4">{active.summary}</p>
            <div className="rounded-2xl bg-ivory-100 p-5 mb-5 space-y-3">
              <div className="flex items-center gap-2 text-charcoal-200">
                <span className="w-6 h-6 rounded-full bg-terracotta-400 text-white text-xs flex items-center justify-center font-bold">1</span>
                <span>Watch the short video — it plays slowly with clear words</span>
              </div>
              <div className="flex items-center gap-2 text-charcoal-200">
                <span className="w-6 h-6 rounded-full bg-terracotta-400 text-white text-xs flex items-center justify-center font-bold">2</span>
                <span>Try one practice question at your own pace</span>
              </div>
              <div className="flex items-center gap-2 text-charcoal-200">
                <span className="w-6 h-6 rounded-full bg-terracotta-400 text-white text-xs flex items-center justify-center font-bold">3</span>
                <span>Mark it complete and earn your safety petal</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setActive(null)}>Later</Button>
              <Button variant="primary" fullWidth onClick={() => toggleComplete(active.id)}>
                {active.completed ? 'Mark as not done' : 'Start lesson'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
