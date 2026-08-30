import { useState } from 'react';
import { COMMUNITY_EVENTS, type CommunityEvent } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

export function NearbyView() {
  const [joined, setJoined] = useState<Set<string>>(new Set());

  const toggleJoin = (id: string) => {
    setJoined((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Nearby & Together" subtitle="Gentle community activities close to home." icon="📍">
        <Button variant="secondary" size="md" onClick={() => {}}>
          <span className="flex items-center gap-2"><Icon name="MapPin" size={18} /> Map view</span>
        </Button>
      </PageHeader>

      <Card className="mb-6 !p-5 bg-gradient-to-br from-saffron-50 to-ivory-100 border-saffron-200">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-saffron-300 flex items-center justify-center shrink-0">
            <Icon name="MapPin" size={24} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-charcoal-300">Around {`Bandra, Mumbai`}</p>
            <p className="text-sm text-charcoal-100">All activities are checked for accessibility — wheelchair-friendly paths, seating, and quiet spaces.</p>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {COMMUNITY_EVENTS.map((event) => (
          <EventCard key={event.id} event={event} joined={joined.has(event.id)} onToggle={() => toggleJoin(event.id)} />
        ))}
      </div>
    </div>
  );
}

function EventCard({ event, joined, onToggle }: { event: CommunityEvent; joined: boolean; onToggle: () => void }) {
  return (
    <Card className="!p-5 animate-fade-up" hover>
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shrink-0 shadow-warm">
          <Icon name={event.icon} size={26} className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="min-w-0">
              <h3 className="nest-title text-xl text-charcoal-300 leading-tight">{event.title}</h3>
              <p className="text-sm text-charcoal-100 mt-0.5">{event.location} · {event.distance}</p>
            </div>
            <span className="rounded-full bg-terracotta-50 text-terracotta-500 px-3 py-1 text-xs font-bold shrink-0">{event.type}</span>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm text-charcoal-100">
            <span className="flex items-center gap-1.5"><Icon name="Clock" size={16} /> {event.datetime}</span>
            <span className="flex items-center gap-1.5"><Icon name="Users" size={16} /> {event.attendees} joining</span>
            {event.accessible && (
              <span className="flex items-center gap-1.5 text-olive-500 font-medium"><Icon name="ShieldCheck" size={16} /> Accessible</span>
            )}
          </div>
          <div className="mt-4">
            <Button size="md" variant={joined ? 'olive' : 'primary'} onClick={onToggle} className="!text-sm">
              {joined ? 'You are joining' : 'Join this activity'}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
