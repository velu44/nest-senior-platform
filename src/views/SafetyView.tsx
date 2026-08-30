import { useState } from 'react';
import { TRUSTED_CIRCLE } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

type AlertState = 'idle' | 'okay' | 'help' | 'emergency';

export function SafetyView() {
  const [alert, setAlert] = useState<AlertState>('idle');
  const [confirming, setConfirming] = useState<Exclude<AlertState, 'idle'> | null>(null);

  const handleConfirm = (type: Exclude<AlertState, 'idle'>) => {
    setAlert(type);
    setConfirming(null);
    setTimeout(() => {
      if (type !== 'emergency') setAlert('idle');
    }, 5000);
  };

  const alertMeta: Record<Exclude<AlertState, 'idle'>, { title: string; subtitle: string; icon: string; color: string }> = {
    okay: { title: 'I am Okay', subtitle: 'Let your trusted circle know you are safe', icon: 'ShieldCheck', color: 'olive' },
    help: { title: 'I Need Help', subtitle: 'Ask someone from your circle to assist', icon: 'Phone', color: 'saffron' },
    emergency: { title: 'Emergency', subtitle: 'Call your emergency contact now', icon: 'LifeBuoy', color: 'terracotta' },
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Safety" subtitle="You are never alone. Help is always one tap away." icon="🛡" />

      {alert !== 'idle' && (
        <Card className={cn('mb-6 !p-6 animate-scale-in border-2',
          alert === 'okay' && 'border-olive-300 bg-olive-50',
          alert === 'help' && 'border-saffron-200 bg-saffron-50',
          alert === 'emergency' && 'border-terracotta-300 bg-terracotta-50'
        )}>
          <div className="flex items-center gap-4">
            <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-warm shrink-0',
              alert === 'okay' && 'bg-olive-300',
              alert === 'help' && 'bg-saffron-300',
              alert === 'emergency' && 'bg-terracotta-400 animate-breathe'
            )}>
              <Icon name={alertMeta[alert as Exclude<AlertState, 'idle'>].icon} size={28} />
            </div>
            <div className="flex-1">
              <h2 className="nest-title text-xl text-charcoal-300">{alertMeta[alert as Exclude<AlertState, 'idle'>].title} sent</h2>
              <p className="text-charcoal-100">{alert === 'emergency' ? 'Calling your emergency contact now…' : 'Your trusted circle has been notified.'}</p>
            </div>
            {alert !== 'emergency' && (
              <Button size="md" variant="secondary" onClick={() => setAlert('idle')}>Dismiss</Button>
            )}
          </div>
        </Card>
      )}

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {(Object.keys(alertMeta) as Exclude<AlertState, 'idle'>[]).map((type) => {
          const meta = alertMeta[type];
          return (
            <Card key={type} className="!p-6 text-center flex flex-col items-center animate-fade-up" hover onClick={() => setConfirming(type)}>
              <div className={cn('w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-all',
                type === 'okay' && 'bg-olive-100 text-olive-400',
                type === 'help' && 'bg-saffron-50 text-saffron-400',
                type === 'emergency' && 'bg-terracotta-50 text-terracotta-400'
              )}>
                <Icon name={meta.icon} size={32} />
              </div>
              <h3 className="font-semibold text-charcoal-300 text-lg">{meta.title}</h3>
              <p className="text-sm text-charcoal-100 mt-1">{meta.subtitle}</p>
            </Card>
          );
        })}
      </div>

      {confirming && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-charcoal-400/50 backdrop-blur-sm" onClick={() => setConfirming(null)} />
          <Card className="relative max-w-md w-full !p-8 text-center animate-scale-in">
            <div className={cn('w-20 h-20 rounded-3xl mx-auto flex items-center justify-center mb-4',
              confirming === 'okay' && 'bg-olive-100 text-olive-400',
              confirming === 'help' && 'bg-saffron-50 text-saffron-400',
              confirming === 'emergency' && 'bg-terracotta-50 text-terracotta-400'
            )}>
              <Icon name={alertMeta[confirming].icon} size={40} />
            </div>
            <h2 className="nest-title text-2xl text-charcoal-300 mb-2">Send "{alertMeta[confirming].title}"?</h2>
            <p className="text-charcoal-100 mb-6">{alertMeta[confirming].subtitle}. {confirming === 'emergency' ? 'This will call your first trusted contact.' : 'This will notify everyone in your trusted circle.'}</p>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setConfirming(null)}>Cancel</Button>
              <Button variant={confirming === 'emergency' ? 'primary' : confirming === 'help' ? 'saffron' : 'olive'} fullWidth onClick={() => handleConfirm(confirming)}>
                Yes, send it
              </Button>
            </div>
          </Card>
        </div>
      )}

      <Card className="!p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-terracotta-50 flex items-center justify-center">
            <Icon name="Users" size={20} className="text-terracotta-400" />
          </div>
          <h2 className="nest-title text-xl text-charcoal-300">Your Trusted Circle</h2>
        </div>
        <p className="text-charcoal-100 mb-4">These people are notified when you need help.</p>
        <div className="space-y-2">
          {TRUSTED_CIRCLE.map((c, i) => (
            <div key={c.id} className="flex items-center gap-3 rounded-2xl bg-ivory-100 p-3">
              <div className={cn('w-11 h-11 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-serif font-semibold',
                i % 4 === 0 && 'from-terracotta-300 to-saffron-200',
                i % 4 === 1 && 'from-olive-300 to-olive-100',
                i % 4 === 2 && 'from-saffron-300 to-terracotta-200',
                i % 4 === 3 && 'from-charcoal-100 to-charcoal-200',
              )}>
                {c.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-charcoal-300">{c.name}</p>
                <p className="text-sm text-charcoal-100">{c.relation} · {c.phone}</p>
              </div>
              {i === 0 && <span className="text-xs font-bold text-terracotta-500 bg-terracotta-50 rounded-full px-2.5 py-1">Emergency contact</span>}
              <button className="tap focus-ring w-10 h-10 rounded-xl bg-olive-100 hover:bg-olive-200 flex items-center justify-center text-olive-400" aria-label={`Call ${c.name}`}>
                <Icon name="Phone" size={18} />
              </button>
            </div>
          ))}
        </div>
        <Button variant="secondary" size="md" fullWidth className="mt-4">
          <span className="flex items-center gap-2 justify-center"><Icon name="Users" size={18} /> Add someone to the circle</span>
        </Button>
      </Card>
    </div>
  );
}
