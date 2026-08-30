import { useEffect, useState } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { MobileNav } from '@/components/MobileNav';
import type { ViewId } from '@/types';

import { TodayView } from '@/views/TodayView';
import { LifePulseView } from '@/views/LifePulseView';
import { JustAskView } from '@/views/JustAskView';
import { MemoryLaneView } from '@/views/MemoryLaneView';
import { ScamLensView } from '@/views/ScamLensView';
import { FamilyBridgeView } from '@/views/FamilyBridgeView';
import { WisdomExchangeView } from '@/views/WisdomExchangeView';
import { NearbyView } from '@/views/NearbyView';
import { SafetyView } from '@/views/SafetyView';
import { DigitalExplainerView } from '@/views/DigitalExplainerView';
import { AcademyView } from '@/views/AcademyView';
import { MemoryFinderView } from '@/views/MemoryFinderView';
import { BrainGardenView } from '@/views/BrainGardenView';
import { MyRhythmView } from '@/views/MyRhythmView';
import { PrivacyView } from '@/views/PrivacyView';
import { FamilyModeView } from '@/views/FamilyModeView';
import { StoryWeaverView } from '@/views/StoryWeaverView';
import { InsightsView } from '@/views/InsightsView';
import { Sage } from '@/components/Sage';

function Shell() {
  const { mode } = useApp();
  const [view, setView] = useState<ViewId>('today');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const navigate = (id: ViewId) => {
    setView(id);
    setMenuOpen(false);
  };

  const renderView = () => {
    if (mode === 'family') return <FamilyModeView />;

    switch (view) {
      case 'today': return <TodayView />;
      case 'life-pulse': return <LifePulseView />;
      case 'just-ask': return <JustAskView />;
      case 'memory-lane': return <MemoryLaneView />;
      case 'scam-lens': return <ScamLensView />;
      case 'family-bridge': return <FamilyBridgeView />;
      case 'wisdom-exchange': return <WisdomExchangeView />;
      case 'nearby': return <NearbyView />;
      case 'safety': return <SafetyView />;
      case 'digital-explainer': return <DigitalExplainerView />;
      case 'academy': return <AcademyView />;
      case 'memory-finder': return <MemoryFinderView />;
      case 'brain-garden': return <BrainGardenView />;
      case 'my-rhythm': return <MyRhythmView />;
      case 'story-weaver': return <StoryWeaverView />;
      case 'insights': return <InsightsView onNavigate={navigate} />;
      case 'privacy': return <PrivacyView />;
      default: return <TodayView />;
    }
  };

  return (
    <div className="min-h-screen bg-ivory-100 hc-bg">
      <div className="flex">
        {mode === 'senior' && <Sidebar current={view} onNavigate={navigate} />}
        <div className="flex-1 min-w-0">
          <Header onOpenMenu={() => setMenuOpen(true)} onNavigateHome={() => navigate('today')} />
          <main key={mode === 'family' ? 'family' : view} className="animate-fade-in">
            {renderView()}
          </main>
        </div>
      </div>
      {menuOpen && <MobileNav current={view} onNavigate={navigate} onClose={() => setMenuOpen(false)} />}
      {mode === 'senior' && <Sage currentView={view} onNavigate={navigate} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
