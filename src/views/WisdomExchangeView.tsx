import { useState } from 'react';
import { SKILL_EXCHANGES, type SkillOffer } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

type Filter = 'all' | 'senior' | 'youth';

export function WisdomExchangeView() {
  const [filter, setFilter] = useState<Filter>('all');
  const [joined, setJoined] = useState<Set<string>>(new Set());

  const filtered = filter === 'all' ? SKILL_EXCHANGES : SKILL_EXCHANGES.filter((s) => s.offeredBy === filter);

  const toggleJoin = (id: string) => {
    setJoined((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Wisdom Exchange" subtitle="You teach a skill. Younger people teach you technology." icon="✦">
        <Button variant="primary" size="md" onClick={() => {}}>
          <span className="flex items-center gap-2"><Icon name="GraduationCap" size={18} /> Offer to teach</span>
        </Button>
      </PageHeader>

      <Card className="mb-6 !p-5 bg-gradient-to-br from-olive-50 to-ivory-100 border-olive-200">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-olive-300 flex items-center justify-center shrink-0 shadow-soft">
            <Icon name="GraduationCap" size={28} className="text-white" />
          </div>
          <div>
            <h2 className="nest-title text-xl text-charcoal-300 mb-1">Everyone has something to share</h2>
            <p className="text-charcoal-100">Your lifetime of knowledge is precious. Teach pickle-making, knitting, or music — and learn WhatsApp, online banking, or scam safety from young mentors.</p>
          </div>
        </div>
      </Card>

      <div className="flex gap-2 mb-6">
        {(['all', 'senior', 'youth'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'tap focus-ring rounded-full px-5 py-2.5 text-sm font-semibold transition-all border-2',
              filter === f
                ? f === 'senior' ? 'bg-terracotta-400 text-white border-terracotta-400'
                  : f === 'youth' ? 'bg-olive-300 text-white border-olive-300'
                  : 'bg-charcoal-300 text-white border-charcoal-300'
                : 'bg-ivory-50 text-charcoal-200 border-ivory-300 hover:border-terracotta-200'
            )}
          >
            {f === 'all' ? 'All sessions' : f === 'senior' ? 'Taught by seniors' : 'Taught by young mentors'}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {filtered.map((skill) => (
          <SkillCard key={skill.id} skill={skill} joined={joined.has(skill.id)} onToggle={() => toggleJoin(skill.id)} />
        ))}
      </div>
    </div>
  );
}

function SkillCard({ skill, joined, onToggle }: { skill: SkillOffer; joined: boolean; onToggle: () => void }) {
  const isSenior = skill.offeredBy === 'senior';
  return (
    <Card className="!p-5 flex flex-col animate-fade-up" hover>
      <div className="flex items-start justify-between mb-3">
        <span className={cn(
          'rounded-full px-3 py-1.5 text-xs font-bold',
          isSenior ? 'bg-terracotta-50 text-terracotta-500' : 'bg-olive-50 text-olive-500'
        )}>
          {isSenior ? 'Senior teacher' : 'Young mentor'}
        </span>
        <span className="flex items-center gap-1 text-sm font-semibold text-saffron-500">
          <Icon name="Sparkles" size={14} /> {skill.rating}
        </span>
      </div>
      <h3 className="nest-title text-xl text-charcoal-300 mb-1.5">{skill.title}</h3>
      <p className="text-charcoal-100 text-sm mb-4 flex-1">{skill.description}</p>
      <div className="flex items-center gap-3 mb-4 text-sm text-charcoal-100">
        <span className="flex items-center gap-1.5"><Icon name="Clock" size={16} /> {skill.duration}</span>
        <span className="flex items-center gap-1.5"><Icon name="Users" size={16} /> {skill.sessions} session{skill.sessions > 1 ? 's' : ''}</span>
        <span className="flex items-center gap-1.5"><Icon name="GraduationCap" size={16} /> {skill.enrolled} joined</span>
      </div>
      <div className="flex items-center justify-between gap-3 pt-4 border-t border-ivory-300/60">
        <div className="flex items-center gap-2 min-w-0">
          <div className={cn(
            'w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold shrink-0',
            isSenior ? 'from-terracotta-300 to-saffron-200' : 'from-olive-300 to-olive-100'
          )}>
            {skill.teacher[0]}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-charcoal-300 text-sm truncate">{skill.teacher}</p>
            <p className="text-xs text-charcoal-100">Age {skill.teacherAge}</p>
          </div>
        </div>
        <Button size="md" variant={joined ? 'olive' : 'secondary'} onClick={onToggle} className="!px-4 !text-sm shrink-0">
          {joined ? 'Joined' : 'Join'}
        </Button>
      </div>
    </Card>
  );
}
