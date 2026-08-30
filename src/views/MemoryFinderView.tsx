import { useState } from 'react';
import { MEMORY_SPOTS, type MemorySpot } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';

export function MemoryFinderView() {
  const [spots, setSpots] = useState(MEMORY_SPOTS);
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState('');
  const [newLocation, setNewLocation] = useState('');

  const filtered = query.trim()
    ? spots.filter((s) => s.item.toLowerCase().includes(query.toLowerCase()) || s.location.toLowerCase().includes(query.toLowerCase()))
    : spots;

  const addSpot = () => {
    if (!newItem.trim() || !newLocation.trim()) return;
    setSpots((prev) => [{
      id: `sp${Date.now()}`,
      item: newItem,
      location: newLocation,
      detail: newLocation,
      icon: 'Search',
      lastUpdated: 'Just now',
    }, ...prev]);
    setNewItem('');
    setNewLocation('');
    setAdding(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Memory Finder" subtitle="Remember where your belongings are kept." icon="🔍">
        <Button variant="primary" size="md" onClick={() => setAdding(!adding)}>
          <span className="flex items-center gap-2"><Icon name="Search" size={18} /> {adding ? 'Cancel' : 'Add item'}</span>
        </Button>
      </PageHeader>

      <Card className="mb-6 !p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Icon name="Search" size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-100" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="w-full rounded-2xl border-2 border-ivory-300 bg-ivory-50 pl-12 pr-5 py-4 text-lg text-charcoal-300 placeholder:text-charcoal-100/60 focus-ring focus:border-terracotta-300"
            />
          </div>
        </div>
      </Card>

      {adding && (
        <Card className="mb-6 !p-5 animate-scale-in">
          <h3 className="font-semibold text-charcoal-300 mb-4">Record where something is</h3>
          <div className="space-y-3 mb-4">
            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="What item? (e.g. Passport)"
              className="w-full rounded-2xl border-2 border-ivory-300 bg-ivory-50 px-5 py-4 text-lg text-charcoal-300 placeholder:text-charcoal-100/60 focus-ring focus:border-terracotta-300"
            />
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="Where is it kept? (e.g. Bedroom cupboard, drawer 2)"
              className="w-full rounded-2xl border-2 border-ivory-300 bg-ivory-50 px-5 py-4 text-lg text-charcoal-300 placeholder:text-charcoal-100/60 focus-ring focus:border-terracotta-300"
            />
          </div>
          <Button variant="primary" fullWidth onClick={addSpot}>Save location</Button>
        </Card>
      )}

      <div className="space-y-3">
        {filtered.length === 0 && (
          <Card className="!p-8 text-center">
            <div className="inline-flex w-16 h-16 rounded-full bg-ivory-200 items-center justify-center mb-3">
              <Icon name="Search" size={28} className="text-charcoal-100" />
            </div>
            <p className="text-charcoal-100">Nothing found for "{query}". Try another word, or add it.</p>
          </Card>
        )}
        {filtered.map((spot) => (
          <SpotCard key={spot.id} spot={spot} />
        ))}
      </div>
    </div>
  );
}

function SpotCard({ spot }: { spot: MemorySpot }) {
  const [found, setFound] = useState(false);
  return (
    <Card className="!p-5 flex items-center gap-4 animate-fade-up" hover onClick={() => setFound(!found)}>
      <div className="w-12 h-12 rounded-2xl bg-terracotta-50 flex items-center justify-center shrink-0">
        <Icon name={spot.icon} size={24} className="text-terracotta-400" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-charcoal-300 text-lg">{spot.item}</h3>
        <p className="text-charcoal-200 text-base">{spot.location}</p>
        <p className="text-sm text-charcoal-100 mt-0.5">{spot.detail} · Updated {spot.lastUpdated}</p>
      </div>
      {found && (
        <div className="shrink-0 w-10 h-10 rounded-full bg-olive-300 flex items-center justify-center text-white animate-scale-in">
          <Icon name="ShieldCheck" size={20} />
        </div>
      )}
    </Card>
  );
}
