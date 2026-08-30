import { useState } from 'react';
import { FAMILY, FAMILY_MESSAGES, type FamilyMessage } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

const AVATAR_COLORS: Record<string, string> = {
  A: 'from-terracotta-300 to-saffron-200',
  P: 'from-olive-300 to-olive-100',
  R: 'from-saffron-300 to-terracotta-200',
  K: 'from-charcoal-100 to-charcoal-200',
  D: 'from-terracotta-400 to-terracotta-200',
};

export function FamilyBridgeView() {
  const [activeId, setActiveId] = useState(FAMILY[0].id);
  const [messages, setMessages] = useState<FamilyMessage[]>(FAMILY_MESSAGES);
  const [input, setInput] = useState('');

  const active = FAMILY.find((f) => f.id === activeId)!;
  const thread = messages.filter((m) => m.fromId === activeId);

  const send = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { id: `me${Date.now()}`, fromId: 'me', text: input, time: 'Just now', type: 'text' }]);
    setInput('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Family Bridge" subtitle="Stay close with the people you love." icon="♥">
        <Button variant="secondary" size="md" onClick={() => {}}>
          <span className="flex items-center gap-2"><Icon name="Images" size={18} /> Share a memory</span>
        </Button>
      </PageHeader>

      <div className="grid lg:grid-cols-[280px_1fr] gap-5">
        <Card className="!p-3 h-fit">
          <p className="px-3 py-2 text-sm font-semibold text-charcoal-100">Your family</p>
          <div className="space-y-1">
            {FAMILY.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveId(f.id)}
                className={cn(
                  'tap focus-ring w-full flex items-center gap-3 rounded-2xl p-3 text-left transition-all',
                  activeId === f.id ? 'bg-terracotta-50 border-2 border-terracotta-200' : 'hover:bg-ivory-200 border-2 border-transparent'
                )}
              >
                <div className={cn('relative w-12 h-12 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-serif font-semibold text-lg shrink-0', AVATAR_COLORS[f.avatar])}>
                  {f.avatar}
                  <span className={cn('absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-ivory-50', f.lastSeen === 'Online now' ? 'bg-olive-300' : 'bg-ivory-400')} />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-charcoal-300 truncate">{f.name}</p>
                  <p className="text-xs text-charcoal-100 truncate">{f.relation} · {f.lastSeen}</p>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="!p-0 flex flex-col h-[60vh] overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-ivory-300/60 bg-ivory-100">
            <div className={cn('w-11 h-11 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-serif font-semibold', AVATAR_COLORS[active.avatar])}>
              {active.avatar}
            </div>
            <div>
              <p className="font-semibold text-charcoal-300">{active.name}</p>
              <p className="text-xs text-charcoal-100">{active.relation} · {active.lastSeen}</p>
            </div>
            <div className="ml-auto flex gap-2">
              <button className="tap focus-ring w-11 h-11 rounded-xl bg-olive-100 hover:bg-olive-200 flex items-center justify-center text-olive-400" aria-label="Video call">
                <Icon name="Video" size={20} />
              </button>
              <button className="tap focus-ring w-11 h-11 rounded-xl bg-terracotta-50 hover:bg-terracotta-100 flex items-center justify-center text-terracotta-400" aria-label="Voice call">
                <Icon name="Phone" size={20} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {thread.length === 0 && (
              <div className="text-center py-10">
                <div className="inline-flex w-16 h-16 rounded-full bg-ivory-200 items-center justify-center mb-3">
                  <Icon name="MessageCircle" size={28} className="text-charcoal-100" />
                </div>
                <p className="text-charcoal-100">Say hello to {active.name}</p>
              </div>
            )}
            {thread.map((m) => (
              <div key={m.id} className="flex animate-fade-up">
                <div className="max-w-[80%] rounded-3xl bg-ivory-200 px-5 py-3.5">
                  {m.type === 'photo' && (
                    <div className="rounded-2xl bg-gradient-to-br from-saffron-200 to-terracotta-100 aspect-video mb-3 flex items-center justify-center">
                      <Icon name="Images" size={32} className="text-white/70" />
                    </div>
                  )}
                  <p className="text-charcoal-300">{m.text}</p>
                  <p className="text-xs text-charcoal-100 mt-1.5">{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-ivory-300/60 bg-ivory-100 flex gap-2">
            <button className="tap focus-ring w-12 h-12 rounded-xl bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200 shrink-0" aria-label="Send photo">
              <Icon name="Images" size={22} />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder={`Message ${active.name}…`}
              className="flex-1 rounded-2xl border-2 border-ivory-300 bg-ivory-50 px-5 py-3.5 text-lg text-charcoal-300 placeholder:text-charcoal-100/60 focus-ring focus:border-terracotta-300"
            />
            <button
              onClick={send}
              className="tap focus-ring w-12 h-12 rounded-xl bg-terracotta-400 hover:bg-terracotta-500 flex items-center justify-center text-white shrink-0 shadow-warm"
              aria-label="Send"
            >
              <Icon name="MessageCircle" size={22} />
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
