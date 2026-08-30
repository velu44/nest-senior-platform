import { useState } from 'react';
import { SCAM_EXAMPLES, type ScamExample } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { VoiceButton } from '@/components/VoiceButton';
import { cn } from '@/utils/cn';

const VERDICT_META = {
  safe: { label: 'Safe', color: 'olive', icon: 'ShieldCheck', bg: 'bg-olive-50', border: 'border-olive-300', text: 'text-olive-500' },
  suspicious: { label: 'Be careful', color: 'saffron', icon: 'ShieldCheck', bg: 'bg-saffron-50', border: 'border-saffron-200', text: 'text-saffron-500' },
  dangerous: { label: 'Dangerous scam', color: 'terracotta', icon: 'ShieldCheck', bg: 'bg-terracotta-50', border: 'border-terracotta-300', text: 'text-terracotta-500' },
};

export function ScamLensView() {
  const [selected, setSelected] = useState<ScamExample | null>(null);
  const [input, setInput] = useState('');
  const [analyzed, setAnalyzed] = useState<ScamExample | null>(null);

  const analyze = (text: string) => {
    if (!text.trim()) return;
    const lower = text.toLowerCase();
    const redFlags: string[] = [];
    let verdict: ScamExample['verdict'] = 'safe';

    if (lower.includes('otp') || lower.includes('one time')) {
      redFlags.push('Asks for an OTP — a real bank never does this');
      verdict = 'dangerous';
    }
    if (lower.includes('won') || lower.includes('lottery') || lower.includes('prize')) {
      redFlags.push('Claims you won something you never entered');
      verdict = 'dangerous';
    }
    if (lower.includes('bit.ly') || lower.includes('tinyurl') || lower.includes('click here')) {
      redFlags.push('Contains a shortened or unknown link');
      if (verdict === 'safe') verdict = 'suspicious';
    }
    if (lower.includes('urgent') || lower.includes('now') || lower.includes('immediately')) {
      redFlags.push('Creates a false sense of urgency');
      if (verdict === 'safe') verdict = 'suspicious';
    }
    if (lower.includes('pay') || lower.includes('rs.') || lower.includes('payment') || lower.includes('fee')) {
      redFlags.push('Asks for money or payment');
      if (verdict === 'safe') verdict = 'suspicious';
    }
    if (lower.includes('account') && lower.includes('blocked')) {
      redFlags.push('Claims your account is blocked — banks do not message this way');
      verdict = 'dangerous';
    }

    const explanations: Record<string, string> = {
      dangerous: 'This message is dangerous. It is trying to steal your money or information. Do not reply, do not click any links, and delete it.',
      suspicious: 'This message is suspicious. Do not act on it without checking with a family member first.',
      safe: 'This message looks safe. There are no obvious signs of a scam, but always trust your instincts.',
    };

    const result: ScamExample = {
      id: 'custom',
      title: 'Your message',
      channel: 'You pasted this',
      date: 'Just now',
      body: text,
      redFlags,
      plainExplanation: explanations[verdict],
      verdict,
    };
    setAnalyzed(result);
    setInput('');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Scam Lens" subtitle="Show me a message. I will explain it in plain words." icon="🛡">
        <Button variant="secondary" size="md" onClick={() => {}}>
          <span className="flex items-center gap-2"><Icon name="ShieldCheck" size={18} /> Learn more</span>
        </Button>
      </PageHeader>

      <Card className="mb-6 !p-6 bg-gradient-to-br from-terracotta-50 to-saffron-50 border-terracotta-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-terracotta-400 flex items-center justify-center shrink-0 shadow-warm">
            <Icon name="ShieldCheck" size={26} className="text-white" />
          </div>
          <div>
            <h2 className="nest-title text-xl text-charcoal-300 mb-1">Paste or read a suspicious message</h2>
            <p className="text-charcoal-100">I will check it and explain it in simple words. You can also read it aloud.</p>
          </div>
        </div>
        <div className="mt-5 space-y-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste the message here, or type what it said…"
            rows={3}
            className="w-full rounded-2xl border-2 border-terracotta-200 bg-white px-5 py-4 text-lg text-charcoal-300 placeholder:text-charcoal-100/60 focus-ring focus:border-terracotta-300 resize-none"
          />
          <div className="flex items-center gap-4">
            <VoiceButton onResult={analyze} label="" size="md" />
            <Button onClick={() => analyze(input)} fullWidth>Explain this message</Button>
          </div>
        </div>
      </Card>

      {analyzed && (
        <div className="mb-6 animate-scale-in">
          <ScamCard scam={analyzed} expanded />
        </div>
      )}

      <h2 className="nest-title text-2xl text-charcoal-300 mb-4">Recent messages</h2>
      <div className="space-y-3">
        {SCAM_EXAMPLES.map((scam) => (
          <ScamCard key={scam.id} scam={scam} expanded={selected?.id === scam.id} onClick={() => setSelected(selected?.id === scam.id ? null : scam)} />
        ))}
      </div>
    </div>
  );
}

function ScamCard({ scam, expanded, onClick }: { scam: ScamExample; expanded?: boolean; onClick?: () => void }) {
  const meta = VERDICT_META[scam.verdict];
  return (
    <Card hover={!!onClick} onClick={onClick} className={cn('!p-5 border-2', meta.border)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center shrink-0', meta.bg)}>
            <Icon name={meta.icon} size={22} className={meta.text} />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-charcoal-300 text-lg leading-tight">{scam.title}</h3>
            <p className="text-sm text-charcoal-100">{scam.channel} · {scam.date}</p>
          </div>
        </div>
        <span className={cn('shrink-0 rounded-full px-3 py-1.5 text-sm font-bold', meta.bg, meta.text)}>
          {meta.label}
        </span>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4 animate-fade-up">
          <div className="rounded-2xl bg-ivory-100 p-4">
            <p className="text-sm font-semibold text-charcoal-100 mb-1">The message says:</p>
            <p className="text-charcoal-200 italic">"{scam.body}"</p>
          </div>

          {scam.redFlags.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-charcoal-200 mb-2">Things to watch out for:</p>
              <div className="space-y-2">
                {scam.redFlags.map((flag, i) => (
                  <div key={i} className="flex items-start gap-2.5 rounded-xl bg-saffron-50 border border-saffron-200 p-3">
                    <Icon name="ShieldCheck" size={18} className="text-saffron-500 shrink-0 mt-0.5" />
                    <span className="text-charcoal-200">{flag}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={cn('rounded-2xl p-4 border-2', meta.bg, meta.border)}>
            <p className="font-semibold text-charcoal-300 mb-1">In plain words:</p>
            <p className="text-lg text-charcoal-300 leading-relaxed">{scam.plainExplanation}</p>
          </div>

          {scam.verdict !== 'safe' && (
            <div className="flex gap-3">
              <Button variant="primary" size="md" fullWidth onClick={() => {}}>Share with Priya</Button>
              <Button variant="secondary" size="md" fullWidth onClick={() => {}}>Block & delete</Button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
