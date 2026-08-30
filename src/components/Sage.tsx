import { useState, useEffect, useRef } from 'react';
import { SAGE_CONTEXTS, type SageContext } from '@/data/mockData';
import type { ViewId } from '@/types';
import { Icon } from './Icon';
import { cn } from '@/utils/cn';

interface SageProps {
  currentView: ViewId;
  onNavigate: (view: ViewId) => void;
}

type SageState = 'dormant' | 'peeking' | 'open';

export function Sage({ currentView, onNavigate }: SageProps) {
  const [state, setState] = useState<SageState>('dormant');
  const [hasGreeted, setHasGreeted] = useState(false);
  const [tab, setTab] = useState<'tip' | 'insight'>('tip');
  const prevViewRef = useRef<ViewId>(currentView);

  const context: SageContext = SAGE_CONTEXTS[currentView] ?? SAGE_CONTEXTS.today;

  // Auto-greet when view changes
  useEffect(() => {
    if (currentView !== prevViewRef.current) {
      setHasGreeted(false);
      prevViewRef.current = currentView;
      setState('peeking');
      const timer = setTimeout(() => {
        if (state === 'peeking') setState('dormant');
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [currentView]);

  // Initial peek on mount
  useEffect(() => {
    const timer = setTimeout(() => setState('peeking'), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpen = () => {
    setState('open');
    setHasGreeted(true);
  };

  const handleClose = () => {
    setState('dormant');
    setTab('tip');
  };

  if (state === 'dormant') {
    return (
      <button
        onClick={() => setState('peeking')}
        className="fixed bottom-5 right-5 z-40 tap focus-ring group"
        aria-label="Open NEST Sage companion"
      >
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-terracotta-400 via-saffron-300 to-terracotta-300 shadow-warm flex items-center justify-center hover:scale-105 transition-transform">
          <Icon name="Bot" size={26} className="text-white" />
          <span className="absolute inset-0 rounded-full bg-terracotta-300/40 animate-breathe" />
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-olive-300 border-2 border-ivory-100" />
        </div>
      </button>
    );
  }

  if (state === 'peeking') {
    return (
      <div className="fixed bottom-5 right-5 z-40 max-w-sm animate-fade-up">
        <button
          onClick={handleClose}
          className="absolute -top-2 -left-2 z-10 w-7 h-7 rounded-full bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200 text-xs shadow-soft"
          aria-label="Dismiss"
        >
          ✕
        </button>
        <button
          onClick={handleOpen}
          className="w-full text-left tap focus-ring"
        >
          <div className="rounded-3xl bg-ivory-50 shadow-lift border border-ivory-300/60 p-5 hover:shadow-warm transition-shadow">
            <div className="flex items-start gap-3">
              <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-terracotta-400 via-saffron-300 to-terracotta-300 shrink-0 flex items-center justify-center shadow-warm">
                <Icon name="Bot" size={22} className="text-white" />
                <span className="absolute inset-0 rounded-2xl bg-terracotta-300/30 animate-breathe" />
              </div>
              <div className="min-w-0 pt-0.5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-terracotta-400">SAGE</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-olive-300" />
                  <span className="text-xs text-charcoal-100">context-aware</span>
                </div>
                <p className="text-sm text-charcoal-300 leading-snug">{context.greeting}</p>
                {!hasGreeted && (
                  <p className="text-xs text-terracotta-400 font-medium mt-2 flex items-center gap-1">
                    Tap to explore <Icon name="ChevronRight" size={12} />
                  </p>
                )}
              </div>
            </div>
          </div>
        </button>
      </div>
    );
  }

  // Open state — full panel
  return (
    <div className="fixed bottom-5 right-5 z-40 w-[340px] max-w-[calc(100vw-2.5rem)] animate-scale-in">
      <div className="rounded-3xl bg-ivory-50 shadow-lift border border-ivory-300/60 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-terracotta-400 via-terracotta-300 to-saffron-300 p-5 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-terracotta-400/20 to-transparent" />
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Icon name="Bot" size={26} className="text-white" />
                <span className="absolute inset-0 rounded-2xl bg-white/10 animate-breathe" />
              </div>
              <div>
                <p className="nest-title text-lg text-white leading-none">Sage</p>
                <p className="text-xs text-white/80 mt-1">Your AI companion</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="tap focus-ring w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-sm"
              aria-label="Close Sage"
            >
              ✕
            </button>
          </div>
          <p className="relative text-sm text-white/90 mt-3 leading-snug">{context.greeting}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-3 bg-ivory-100 border-b border-ivory-300/50">
          <button
            onClick={() => setTab('tip')}
            className={cn(
              'tap focus-ring flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all',
              tab === 'tip' ? 'bg-terracotta-400 text-white shadow-soft' : 'text-charcoal-200 hover:bg-ivory-200'
            )}
          >
            <span className="flex items-center justify-center gap-1.5">
              <Icon name="Lightbulb" size={15} /> Tip
            </span>
          </button>
          <button
            onClick={() => setTab('insight')}
            className={cn(
              'tap focus-ring flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all',
              tab === 'insight' ? 'bg-terracotta-400 text-white shadow-soft' : 'text-charcoal-200 hover:bg-ivory-200'
            )}
          >
            <span className="flex items-center justify-center gap-1.5">
              <Icon name="Sparkles" size={15} /> Insight
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 min-h-[120px]">
          {tab === 'tip' ? (
            <div className="animate-fade-up">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-xl bg-saffron-50 flex items-center justify-center">
                  <Icon name="Lightbulb" size={18} className="text-saffron-500" />
                </div>
                <span className="text-sm font-bold text-charcoal-200">Gentle tip</span>
              </div>
              <p className="text-charcoal-300 leading-relaxed">{context.tip}</p>
            </div>
          ) : (
            <div className="animate-fade-up">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-xl bg-olive-50 flex items-center justify-center">
                  <Icon name="Sparkles" size={18} className="text-olive-400" />
                </div>
                <span className="text-sm font-bold text-charcoal-200">Pattern noticed</span>
              </div>
              <p className="text-charcoal-300 leading-relaxed mb-4">{context.insight}</p>
            </div>
          )}

          {context.action && tab === 'insight' && (
            <button
              onClick={() => {
                onNavigate(context.action.target as ViewId);
                handleClose();
              }}
              className="tap focus-ring w-full mt-2 rounded-2xl bg-terracotta-50 hover:bg-terracotta-100 border-2 border-terracotta-200 text-terracotta-500 font-semibold py-3 px-4 flex items-center justify-between transition-all"
            >
              <span>{context.action.label}</span>
              <Icon name="ChevronRight" size={18} />
            </button>
          )}
        </div>

        {/* Quick actions */}
        <div className="px-5 pb-5 pt-2 border-t border-ivory-300/50">
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => { onNavigate('just-ask'); handleClose(); }}
              className="tap focus-ring rounded-xl bg-ivory-100 hover:bg-ivory-200 py-3 flex flex-col items-center gap-1 transition-all"
            >
              <Icon name="MessageCircle" size={18} className="text-terracotta-400" />
              <span className="text-xs font-medium text-charcoal-200">Ask</span>
            </button>
            <button
              onClick={() => { onNavigate('insights'); handleClose(); }}
              className="tap focus-ring rounded-xl bg-ivory-100 hover:bg-ivory-200 py-3 flex flex-col items-center gap-1 transition-all"
            >
              <Icon name="TrendingUp" size={18} className="text-olive-400" />
              <span className="text-xs font-medium text-charcoal-200">Insights</span>
            </button>
            <button
              onClick={() => { onNavigate('story-weaver'); handleClose(); }}
              className="tap focus-ring rounded-xl bg-ivory-100 hover:bg-ivory-200 py-3 flex flex-col items-center gap-1 transition-all"
            >
              <Icon name="BookOpen" size={18} className="text-saffron-400" />
              <span className="text-xs font-medium text-charcoal-200">Stories</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
