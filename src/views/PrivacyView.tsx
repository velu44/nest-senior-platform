import { useState } from 'react';
import { PRIVACY_CONTROLS, type PrivacyControl } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

export function PrivacyView() {
  const [controls, setControls] = useState(PRIVACY_CONTROLS);

  const toggle = (id: string) => {
    setControls((prev) => prev.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c)));
  };

  const sharedCount = controls.filter((c) => c.enabled).length;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Privacy" subtitle="You decide what your family can see. Always." icon="🔒" />

      <Card className="mb-6 !p-5 bg-gradient-to-br from-terracotta-50 to-ivory-100 border-terracotta-200">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-terracotta-400 flex items-center justify-center shrink-0 shadow-warm">
            <Icon name="Lock" size={24} className="text-white" />
          </div>
          <div className="flex-1">
            <h2 className="nest-title text-xl text-charcoal-300">You are in control</h2>
            <p className="text-charcoal-100 text-sm">Nothing is shared unless you choose it. You can change your mind at any time.</p>
          </div>
          <div className="text-right shrink-0">
            <p className="nest-title text-3xl text-terracotta-400">{sharedCount}</p>
            <p className="text-xs text-charcoal-100">sharing</p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {controls.map((control) => (
          <PrivacyCard key={control.id} control={control} onToggle={() => toggle(control.id)} />
        ))}
      </div>

      <Card className="mt-6 !p-5 bg-olive-50 border-olive-200">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-olive-300 flex items-center justify-center shrink-0">
            <Icon name="ShieldCheck" size={22} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-charcoal-300 text-lg">Your data stays yours</h3>
            <p className="text-charcoal-100 text-sm mt-1">NEST never sells your information. Everything you share is encrypted and only seen by the people you choose.</p>
          </div>
        </div>
      </Card>

      <div className="flex gap-3 mt-6">
        <Button variant="secondary" fullWidth onClick={() => {}}>Download my data</Button>
        <Button variant="ghost" fullWidth onClick={() => {}}>Delete my account</Button>
      </div>
    </div>
  );
}

function PrivacyCard({ control, onToggle }: { control: PrivacyControl; onToggle: () => void }) {
  return (
    <Card className="!p-5 flex items-center gap-4 animate-fade-up" hover onClick={onToggle}>
      <div className={cn(
        'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors',
        control.enabled ? 'bg-olive-100 text-olive-400' : 'bg-ivory-200 text-charcoal-100'
      )}>
        <Icon name={control.icon} size={24} />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-charcoal-300 text-lg">{control.label}</h3>
        <p className="text-sm text-charcoal-100">{control.description}</p>
        <p className="text-xs text-charcoal-100 mt-1">Shared with: <span className="font-semibold">{control.sharedWith}</span></p>
      </div>
      <div className={cn(
        'shrink-0 w-14 h-8 rounded-full p-1 transition-colors',
        control.enabled ? 'bg-olive-300' : 'bg-ivory-400'
      )}>
        <div className={cn('w-6 h-6 rounded-full bg-white transition-transform', control.enabled && 'translate-x-6')} />
      </div>
    </Card>
  );
}
