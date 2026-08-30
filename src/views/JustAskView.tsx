import { useState } from 'react';
import { JUST_ASK_SUGGESTIONS, JUST_ASK_RESPONSES } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { VoiceButton } from '@/components/VoiceButton';
import { useApp } from '@/context/AppContext';
import { cn } from '@/utils/cn';

interface Message {
  role: 'user' | 'nest';
  text: string;
}

export function JustAskView() {
  const { settings } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'nest', text: 'Hello Meena. I am here to help with anything — just ask by speaking or typing. What would you like to know?' },
  ]);
  const [input, setInput] = useState('');

  const send = (text: string) => {
    if (!text.trim()) return;
    const clean = text.replace(/^__voice_unsupported__$/, '');
    const userMsg: Message = { role: 'user', text: clean || text };
    const response = JUST_ASK_RESPONSES[clean] ?? getFallbackResponse(clean);
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'nest', text: response }]);
      speak(response);
    }, 500);
  };

  const speak = (text: string) => {
    if (!settings.voiceFirst) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-IN';
      u.rate = 0.9;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
    } catch { /* ignore */ }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Just Ask" subtitle="Ask me anything, by voice or by typing." icon="✦" />

      <div className="space-y-4 mb-6">
        {messages.map((msg, i) => (
          <div key={i} className={cn('flex animate-fade-up', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={cn(
              'max-w-[85%] rounded-3xl px-5 py-4 text-lg',
              msg.role === 'user'
                ? 'bg-terracotta-400 text-white rounded-br-lg'
                : 'bg-ivory-50 border border-ivory-300/60 text-charcoal-300 rounded-bl-lg shadow-soft'
            )}>
              {msg.role === 'nest' && (
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center">
                    <Icon name="Sparkles" size={14} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold text-charcoal-100">NEST</span>
                </div>
              )}
              <p className={msg.role === 'user' ? 'leading-relaxed' : 'leading-relaxed'}>{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-charcoal-100">Try asking:</p>
        <div className="flex flex-wrap gap-2">
          {JUST_ASK_SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="tap focus-ring rounded-full bg-ivory-200 hover:bg-terracotta-50 hover:text-terracotta-500 px-4 py-2.5 text-sm font-medium text-charcoal-200 transition-all border border-ivory-300"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Card className="mt-6 !p-5">
        <div className="flex items-center gap-4">
          <VoiceButton onResult={send} label="" size="md" />
          <div className="flex-1 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              placeholder="Type your question…"
              className="flex-1 rounded-2xl border-2 border-ivory-300 bg-ivory-50 px-5 py-4 text-lg text-charcoal-300 placeholder:text-charcoal-100/60 focus-ring focus:border-terracotta-300"
            />
            <Button onClick={() => send(input)} size="md" className="!px-5">
              <Icon name="MessageCircle" size={22} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function getFallbackResponse(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('hello') || q.includes('hi ') || q === 'hi') return 'Hello, Meena. How can I help you today?';
  if (q.includes('weather')) return 'It looks like a pleasant day in Bandra — around 29 degrees with a gentle breeze. A good day for your morning walk.';
  if (q.includes('medicine') || q.includes('medication')) return 'Your next medicine is at 8:00 PM. Would you like me to remind you when it is time?';
  if (q.includes('family') || q.includes('aarav')) return 'Aarav would love to hear from you. You can call him through Family Bridge — would you like me to open it for you?';
  if (q.includes('scam') || q.includes('safe')) return 'If you have received a message that worries you, open Scam Lens and I will help you understand if it is safe.';
  if (q.includes('thank')) return 'You are most welcome, Meena. I am always here whenever you need me.';
  return 'That is a wonderful question. Let me think about it — could you tell me a little more, or try one of the suggestions below?';
}
