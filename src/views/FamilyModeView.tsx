import { FAMILY, FAMILY_MESSAGES, MEMORIES, LIFE_PULSE_HISTORY, PRIVACY_CONTROLS, TRUSTED_CIRCLE, MEENA } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

export function FamilyModeView() {
  const latestPulse = LIFE_PULSE_HISTORY[LIFE_PULSE_HISTORY.length - 1];
  const sharedControls = PRIVACY_CONTROLS.filter((c) => c.enabled);
  const recentMessages = FAMILY_MESSAGES.slice(0, 3);
  const recentMemories = MEMORIES.slice(0, 4);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Family View" subtitle={`Connected to ${MEENA.name} — what she has chosen to share with you.`} icon="♥" />

      <Card className="mb-6 !p-5 bg-gradient-to-br from-olive-50 to-ivory-100 border-olive-200">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-terracotta-300 to-saffron-200 flex items-center justify-center text-white font-serif font-semibold text-2xl shrink-0">
            {MEENA.avatar}
          </div>
          <div className="flex-1">
            <h2 className="nest-title text-xl text-charcoal-300">{MEENA.name}, {MEENA.age}</h2>
            <p className="text-sm text-charcoal-100">{MEENA.location} · Last active: Just now</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-olive-50 text-olive-500 px-3 py-1.5 text-sm font-bold">
            <Icon name="ShieldCheck" size={16} /> Doing well
          </span>
        </div>
      </Card>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card className="!p-5">
          <div className="flex items-center gap-2 mb-3">
            <Icon name="HeartPulse" size={20} className="text-terracotta-400" />
            <h3 className="font-semibold text-charcoal-300">Wellbeing today</h3>
          </div>
          <p className="nest-title text-4xl text-olive-500 mb-1">{latestPulse.score}<span className="text-lg text-charcoal-100">/16</span></p>
          <p className="text-sm text-charcoal-100">A steady, gentle day. Mood and body are both comfortable.</p>
          <div className="mt-3 flex items-end gap-1 h-16">
            {LIFE_PULSE_HISTORY.map((r) => (
              <div key={r.date} className="flex-1 rounded-t bg-gradient-to-t from-terracotta-400 to-saffron-200" style={{ height: `${(r.score / 16) * 100}%` }} />
            ))}
          </div>
        </Card>

        <Card className="!p-5">
          <div className="flex items-center gap-2 mb-3">
            <Icon name="Lock" size={20} className="text-terracotta-400" />
            <h3 className="font-semibold text-charcoal-300">What she shares with you</h3>
          </div>
          <div className="space-y-2">
            {sharedControls.map((c) => (
              <div key={c.id} className="flex items-center gap-2 rounded-lg bg-ivory-100 px-3 py-2">
                <Icon name={c.icon} size={16} className="text-charcoal-100" />
                <span className="text-sm text-charcoal-200">{c.label}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="!p-5">
          <div className="flex items-center gap-2 mb-3">
            <Icon name="Users" size={20} className="text-terracotta-400" />
            <h3 className="font-semibold text-charcoal-300">Trusted circle</h3>
          </div>
          <div className="space-y-2">
            {TRUSTED_CIRCLE.slice(0, 4).map((c, i) => (
              <div key={c.id} className="flex items-center gap-2">
                <div className={cn('w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold text-sm',
                  i % 4 === 0 && 'from-terracotta-300 to-saffron-200',
                  i % 4 === 1 && 'from-olive-300 to-olive-100',
                  i % 4 === 2 && 'from-saffron-300 to-terracotta-200',
                  i % 4 === 3 && 'from-charcoal-100 to-charcoal-200',
                )}>{c.avatar}</div>
                <span className="text-sm text-charcoal-200">{c.name} ({c.relation})</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <h2 className="nest-title text-2xl text-charcoal-300 mb-4">Recent messages</h2>
      <div className="space-y-2 mb-6">
        {recentMessages.map((m) => {
          const sender = FAMILY.find((f) => f.id === m.fromId);
          return (
            <Card key={m.id} className="!p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta-300 to-saffron-200 flex items-center justify-center text-white font-semibold shrink-0">
                {sender?.avatar ?? 'M'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-charcoal-300">{m.text}</p>
                <p className="text-xs text-charcoal-100">{sender?.name ?? 'Meena'} · {m.time}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <h2 className="nest-title text-2xl text-charcoal-300 mb-4">Recent memories she shared</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {recentMemories.map((m) => (
          <Card key={m.id} className="!p-0 overflow-hidden" hover>
            <div className="aspect-square bg-gradient-to-br from-terracotta-200 to-saffron-100 flex items-center justify-center">
              <Icon name="Images" size={28} className="text-white/70" />
            </div>
            <div className="p-3">
              <p className="font-semibold text-charcoal-300 text-sm">{m.title}</p>
              <p className="text-xs text-charcoal-100">{m.year}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="!p-5 bg-saffron-50 border-saffron-200">
        <div className="flex items-center gap-4">
          <Icon name="ShieldCheck" size={24} className="text-saffron-500 shrink-0" />
          <p className="text-charcoal-200 text-sm flex-1">You are seeing what {MEENA.name} has chosen to share. She can change this at any time from her Privacy settings.</p>
        </div>
      </Card>

      <div className="mt-6">
        <Button variant="primary" fullWidth onClick={() => {}}>
          <span className="flex items-center gap-2 justify-center"><Icon name="Phone" size={20} /> Call Meena</span>
        </Button>
      </div>
    </div>
  );
}
