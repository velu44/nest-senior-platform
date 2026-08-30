import { NAV_ITEMS, NAV_GROUPS, type NavItem } from '@/data/navigation';
import type { ViewId } from '@/types';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';

interface MobileNavProps {
  current: ViewId;
  onNavigate: (id: ViewId) => void;
  onClose: () => void;
}

export function MobileNav({ current, onNavigate, onClose }: MobileNavProps) {
  const grouped = Object.entries(NAV_GROUPS)
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([key, meta]) => ({
      ...meta,
      items: NAV_ITEMS.filter((i) => i.group === key),
    }));

  return (
    <div className="fixed inset-0 z-50 lg:hidden animate-fade-in">
      <div className="absolute inset-0 bg-charcoal-400/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-ivory-50 shadow-lift overflow-y-auto animate-fade-up">
        <div className="px-6 pt-7 pb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shadow-warm">
              <Icon name="Sun" size={22} className="text-white" />
            </div>
            <div>
              <p className="nest-title text-xl text-charcoal-300 leading-none">NEST</p>
              <p className="text-xs text-charcoal-100 mt-0.5">Living well, every day</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="tap focus-ring w-11 h-11 rounded-full bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200 text-xl"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="px-3 pb-6 space-y-5">
          {grouped.map((group) => (
            <div key={group.label}>
              <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal-100/70">{group.label}</p>
              <div className="space-y-1">
                {group.items.map((item: NavItem) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={cn(
                      'tap focus-ring w-full flex items-center gap-3 rounded-2xl px-3 py-3 text-left transition-all',
                      current === item.id ? 'bg-terracotta-400 text-white shadow-warm' : 'text-charcoal-200 hover:bg-ivory-200'
                    )}
                  >
                    <span className={cn(
                      'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
                      current === item.id ? 'bg-white/20' : 'bg-ivory-200'
                    )}>
                      <Icon name={item.icon} size={20} className={current === item.id ? 'text-white' : 'text-terracotta-400'} />
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
