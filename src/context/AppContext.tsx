import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AccessibilitySettings, AppMode, TextSize, ContrastMode, MotionMode } from '@/types';

interface AppContextValue {
  settings: AccessibilitySettings;
  mode: AppMode;
  setTextSize: (s: TextSize) => void;
  setContrast: (c: ContrastMode) => void;
  setMotion: (m: MotionMode) => void;
  toggleVoiceFirst: () => void;
  setMode: (m: AppMode) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = 'nest-accessibility';

const DEFAULTS: AccessibilitySettings = {
  textSize: 'lg',
  contrast: 'normal',
  motion: 'full',
  voiceFirst: false,
};

function loadSettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return DEFAULTS;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(loadSettings);
  const [mode, setMode] = useState<AppMode>('senior');

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-text', settings.textSize);
    root.setAttribute('data-contrast', settings.contrast);
    root.setAttribute('data-motion', settings.motion);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const value: AppContextValue = {
    settings,
    mode,
    setTextSize: (s) => setSettings((p) => ({ ...p, textSize: s })),
    setContrast: (c) => setSettings((p) => ({ ...p, contrast: c })),
    setMotion: (m) => setSettings((p) => ({ ...p, motion: m })),
    toggleVoiceFirst: () => setSettings((p) => ({ ...p, voiceFirst: !p.voiceFirst })),
    setMode,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
