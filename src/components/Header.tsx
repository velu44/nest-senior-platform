import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { MEENA } from '@/data/mockData';
import { Icon } from './Icon';
import { AccessibilityPanel } from './AccessibilityPanel';
import { cn } from '@/utils/cn';
import type { AppMode } from '@/types';

interface HeaderProps {
  onOpenMenu: () => void;
  onNavigateHome: () => void;
}

export function Header({ onOpenMenu, onNavigateHome }: HeaderProps) {
  const { mode, setMode } = useApp();
  const [showA11y, setShowA11y] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-ivory-100/85 backdrop-blur-md border-b border-ivory-300/60">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onOpenMenu}
              className="tap focus-ring lg:hidden w-11 h-11 rounded-xl bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200"
              aria-label="Open menu"
            >
              <Icon name="LayoutGrid" size={22} />
            </button>
            <button onClick={onNavigateHome} className="flex items-center gap-2.5 min-w-0 focus-ring rounded-xl">
              <div className="lg:hidden w-9 h-9 rounded-xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shrink-0">
                <Icon name="Sun" size={18} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="nest-title text-lg text-charcoal-300 leading-none hidden sm:block">NEST</p>
                <p className="text-xs text-charcoal-100 truncate">{MEENA.greeting}</p>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <ModeToggle mode={mode} setMode={setMode} />
            <button
              onClick={() => setShowA11y(true)}
              className="tap focus-ring w-11 h-11 rounded-xl bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200"
              aria-label="Adjust text size and accessibility"
            >
              <Icon name="Settings" size={20} />
            </button>
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-terracotta-300 to-saffron-200 flex items-center justify-center text-white font-serif font-semibold text-lg shrink-0 shadow-soft">
              {MEENA.avatar}
            </div>
          </div>
        </div>
      </header>
      {showA11y && <AccessibilityPanel onClose={() => setShowA11y(false)} />}
    </>
  );
}

function ModeToggle({ mode, setMode }: { mode: AppMode; setMode: (m: AppMode) => void }) {
  return (
    <div className="flex items-center rounded-xl bg-ivory-200 p-1 gap-1">
      <button
        onClick={() => setMode('senior')}
        className={cn(
          'tap focus-ring px-3 py-2 rounded-lg text-sm font-medium transition-all',
          mode === 'senior' ? 'bg-terracotta-400 text-white shadow-soft' : 'text-charcoal-200 hover:bg-ivory-300'
        )}
      >
        Senior
      </button>
      <button
        onClick={() => setMode('family')}
        className={cn(
          'tap focus-ring px-3 py-2 rounded-lg text-sm font-medium transition-all',
          mode === 'family' ? 'bg-olive-300 text-white shadow-soft' : 'text-charcoal-200 hover:bg-ivory-300'
        )}
      >
        Family
      </button>
    </div>
  );
}
