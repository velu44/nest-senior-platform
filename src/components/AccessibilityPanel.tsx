import { useApp } from '@/context/AppContext';
import type { TextSize } from '@/types';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';

const SIZES: { id: TextSize; label: string; sample: string }[] = [
  { id: 'md', label: 'Standard', sample: 'Aa' },
  { id: 'lg', label: 'Large', sample: 'Aa' },
  { id: 'xl', label: 'Larger', sample: 'A' },
  { id: '2xl', label: 'Largest', sample: 'A' },
];

export function AccessibilityPanel({ onClose }: { onClose: () => void }) {
  const { settings, setTextSize, setContrast, setMotion, toggleVoiceFirst } = useApp();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center animate-fade-in">
      <div className="absolute inset-0 bg-charcoal-400/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-ivory-100 rounded-t-5xl sm:rounded-5xl shadow-lift p-6 sm:p-8 animate-scale-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="nest-title text-2xl text-charcoal-300">Adjust for comfort</h2>
          <button
            onClick={onClose}
            className="tap focus-ring w-11 h-11 rounded-full bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200 text-xl"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal-100 mb-3">Text size</h3>
            <div className="grid grid-cols-4 gap-2">
              {SIZES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setTextSize(s.id)}
                  className={cn(
                    'tap focus-ring rounded-2xl p-3 border-2 flex flex-col items-center gap-1 transition-all',
                    settings.textSize === s.id
                      ? 'border-terracotta-400 bg-terracotta-50 text-charcoal-300'
                      : 'border-ivory-300 bg-ivory-50 text-charcoal-200 hover:border-terracotta-200'
                  )}
                >
                  <span className="font-serif font-semibold" style={{ fontSize: s.id === '2xl' ? '1.6rem' : s.id === 'xl' ? '1.4rem' : '1.2rem' }}>
                    {s.sample}
                  </span>
                  <span className="text-xs">{s.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal-100 mb-3">Contrast</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setContrast('normal')}
                className={cn(
                  'tap focus-ring rounded-2xl p-4 border-2 text-left transition-all',
                  settings.contrast === 'normal'
                    ? 'border-terracotta-400 bg-terracotta-50'
                    : 'border-ivory-300 bg-ivory-50 hover:border-terracotta-200'
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-5 rounded-full bg-ivory-100 border border-charcoal-200" />
                  <span className="font-semibold text-charcoal-300">Warm</span>
                </div>
                <p className="text-sm text-charcoal-100">Soft, easy tones</p>
              </button>
              <button
                onClick={() => setContrast('high')}
                className={cn(
                  'tap focus-ring rounded-2xl p-4 border-2 text-left transition-all',
                  settings.contrast === 'high'
                    ? 'border-charcoal-300 bg-white'
                    : 'border-ivory-300 bg-ivory-50 hover:border-terracotta-200'
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-5 rounded-full bg-white border-2 border-black" />
                  <span className="font-semibold text-charcoal-300">High contrast</span>
                </div>
                <p className="text-sm text-charcoal-100">Bold and clear</p>
              </button>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal-100 mb-3">Motion</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setMotion('full')}
                className={cn(
                  'tap focus-ring rounded-2xl p-4 border-2 text-left transition-all',
                  settings.motion === 'full'
                    ? 'border-terracotta-400 bg-terracotta-50'
                    : 'border-ivory-300 bg-ivory-50 hover:border-terracotta-200'
                )}
              >
                <span className="font-semibold text-charcoal-300">Full motion</span>
                <p className="text-sm text-charcoal-100">Gentle animations</p>
              </button>
              <button
                onClick={() => setMotion('reduced')}
                className={cn(
                  'tap focus-ring rounded-2xl p-4 border-2 text-left transition-all',
                  settings.motion === 'reduced'
                    ? 'border-terracotta-400 bg-terracotta-50'
                    : 'border-ivory-300 bg-ivory-50 hover:border-terracotta-200'
                )}
              >
                <span className="font-semibold text-charcoal-300">Reduced motion</span>
                <p className="text-sm text-charcoal-100">Calm and still</p>
              </button>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal-100 mb-3">Voice</h3>
            <button
              onClick={toggleVoiceFirst}
              className={cn(
                'tap focus-ring w-full rounded-2xl p-4 border-2 text-left transition-all flex items-center justify-between',
                settings.voiceFirst
                  ? 'border-terracotta-400 bg-terracotta-50'
                  : 'border-ivory-300 bg-ivory-50 hover:border-terracotta-200'
              )}
            >
              <div>
                <span className="font-semibold text-charcoal-300">Voice-first mode</span>
                <p className="text-sm text-charcoal-100">Speak instead of type</p>
              </div>
              <div className={cn('w-12 h-7 rounded-full p-1 transition-colors', settings.voiceFirst ? 'bg-olive-300' : 'bg-ivory-400')}>
                <div className={cn('w-5 h-5 rounded-full bg-white transition-transform', settings.voiceFirst && 'translate-x-5')} />
              </div>
            </button>
          </section>
        </div>

        <button
          onClick={onClose}
          className="tap focus-ring mt-6 w-full rounded-2xl bg-terracotta-400 text-white py-4 text-lg font-semibold hover:bg-terracotta-500 transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}
