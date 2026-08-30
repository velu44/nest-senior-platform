import { NAV_ITEMS, NAV_GROUPS, type NavItem } from '@/data/navigation';
import type { ViewId } from '@/types';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';

interface SidebarProps {
  current: ViewId;
  onNavigate: (id: ViewId) => void;
}

export function Sidebar({ current, onNavigate }: SidebarProps) {
  const grouped = Object.entries(NAV_GROUPS)
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([key, meta]) => ({
      ...meta,
      items: NAV_ITEMS.filter((i) => i.group === key),
    }));

  return (
    <aside className="hidden lg:flex flex-col w-72 shrink-0 bg-ivory-50 border-r border-ivory-300/70 h-screen sticky top-0 overflow-y-auto">
      <div className="px-6 pt-7 pb-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shadow-warm">
          <Icon name="Sun" size={22} className="text-white" />
        </div>
        <div>
          <p className="nest-title text-xl text-charcoal-300 leading-none">NEST</p>
          <p className="text-xs text-charcoal-100 mt-0.5">Living well, every day</p>
        </div>
      </div>

      <nav className="flex-1 px-3 pb-6 space-y-5">
        {grouped.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal-100/70">{group.label}</p>
            <div className="space-y-1">
              {group.items.map((item: NavItem) => (
                <NavButton key={item.id} item={item} active={current === item.id} onClick={() => onNavigate(item.id)} />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}

function NavButton({ item, active, onClick }: { item: NavItem; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'tap focus-ring w-full flex items-center gap-3 rounded-2xl px-3 py-3 text-left transition-all group',
        active
          ? 'bg-terracotta-400 text-white shadow-warm'
          : 'text-charcoal-200 hover:bg-ivory-200'
      )}
      aria-current={active ? 'page' : undefined}
    >
      <span className={cn(
        'w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors',
        active ? 'bg-white/20' : 'bg-ivory-200 group-hover:bg-ivory-300'
      )}>
        <Icon name={item.icon} size={20} className={active ? 'text-white' : 'text-terracotta-400'} />
      </span>
      <span className="min-w-0">
        <span className="block font-medium leading-tight truncate">{item.label}</span>
        <span className={cn('block text-xs leading-tight truncate', active ? 'text-white/80' : 'text-charcoal-100/70')}>
          {item.description}
        </span>
      </span>
    </button>
  );
}
