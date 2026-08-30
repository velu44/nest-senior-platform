import { useState } from 'react';
import { DIGITAL_DOCS, type DigitalDoc } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

const TYPE_META = {
  bill: { label: 'Bill', icon: 'Wallet', bg: 'bg-saffron-50', text: 'text-saffron-500' },
  form: { label: 'Form', icon: 'FileText', bg: 'bg-terracotta-50', text: 'text-terracotta-500' },
  message: { label: 'Message', icon: 'FileText', bg: 'bg-olive-50', text: 'text-olive-500' },
};

export function DigitalExplainerView() {
  const [selected, setSelected] = useState<DigitalDoc | null>(null);
  const [showOriginal, setShowOriginal] = useState(false);

  const open = (doc: DigitalDoc) => {
    setSelected(doc);
    setShowOriginal(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Digital Explainer" subtitle="Bills, forms and messages — explained in simple words." icon="✦">
        <Button variant="secondary" size="md" onClick={() => {}}>
          <span className="flex items-center gap-2"><Icon name="FileText" size={18} /> Add a document</span>
        </Button>
      </PageHeader>

      <Card className="mb-6 !p-5 bg-gradient-to-br from-terracotta-50 to-ivory-100 border-terracotta-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-terracotta-400 flex items-center justify-center shrink-0 shadow-warm">
            <Icon name="FileText" size={24} className="text-white" />
          </div>
          <div>
            <h2 className="nest-title text-xl text-charcoal-300 mb-1">Confusing words, made clear</h2>
            <p className="text-charcoal-100">Paste a bill, form, or letter, and I will rewrite it in plain language — telling you exactly what to do.</p>
          </div>
        </div>
      </Card>

      <h2 className="nest-title text-2xl text-charcoal-300 mb-4">Your documents</h2>
      <div className="space-y-3">
        {DIGITAL_DOCS.map((doc) => {
          const meta = TYPE_META[doc.type];
          return (
            <Card key={doc.id} hover onClick={() => open(doc)} className="!p-5 flex items-center gap-4">
              <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center shrink-0', meta.bg)}>
                <Icon name={meta.icon} size={24} className={meta.text} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-charcoal-300 text-lg truncate">{doc.title}</h3>
                  <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-bold', meta.bg, meta.text)}>{meta.label}</span>
                </div>
                <p className="text-sm text-charcoal-100">{doc.source} · {doc.date}</p>
              </div>
              {doc.actionNeeded && (
                <span className="shrink-0 flex items-center gap-1.5 rounded-full bg-saffron-50 text-saffron-500 px-3 py-1.5 text-xs font-bold">
                  <Icon name="Clock" size={14} /> Action needed
                </span>
              )}
            </Card>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-charcoal-400/50 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <Card className="relative max-w-lg w-full !p-6 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', TYPE_META[selected.type].bg)}>
                  <Icon name={TYPE_META[selected.type].icon} size={22} className={TYPE_META[selected.type].text} />
                </div>
                <div>
                  <h2 className="nest-title text-xl text-charcoal-300">{selected.title}</h2>
                  <p className="text-sm text-charcoal-100">{selected.source} · {selected.date}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="tap focus-ring w-10 h-10 rounded-full bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200">✕</button>
            </div>

            {selected.actionNeeded && selected.actionSummary && (
              <div className="rounded-2xl bg-saffron-50 border-2 border-saffron-200 p-4 mb-5">
                <p className="flex items-start gap-2 text-charcoal-300 font-medium">
                  <Icon name="Clock" size={20} className="text-saffron-500 shrink-0 mt-0.5" />
                  {selected.actionSummary}
                </p>
              </div>
            )}

            <div className="space-y-3 mb-5">
              {selected.simplified.map((s, i) => (
                <div key={i} className="rounded-2xl bg-ivory-100 p-4 animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <p className="text-sm font-semibold text-charcoal-100 mb-1">{s.label}</p>
                  <p className="text-lg text-charcoal-300">{s.text}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowOriginal(!showOriginal)}
              className="text-sm font-medium text-terracotta-400 hover:text-terracotta-500 mb-3"
            >
              {showOriginal ? 'Hide original text' : 'Show the original text'}
            </button>
            {showOriginal && (
              <div className="rounded-2xl bg-charcoal-300/5 border border-ivory-300 p-4 mb-5">
                <p className="text-sm text-charcoal-100 italic">{selected.original}</p>
              </div>
            )}

            {selected.actionNeeded && (
              <Button variant="primary" fullWidth onClick={() => {}}>
                {selected.type === 'bill' ? 'Pay now with help' : selected.type === 'form' ? 'Start this form' : 'Mark as handled'}
              </Button>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
