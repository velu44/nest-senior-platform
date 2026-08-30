export type ViewId =
  | 'today'
  | 'life-pulse'
  | 'just-ask'
  | 'memory-lane'
  | 'scam-lens'
  | 'family-bridge'
  | 'wisdom-exchange'
  | 'nearby'
  | 'safety'
  | 'digital-explainer'
  | 'academy'
  | 'memory-finder'
  | 'brain-garden'
  | 'my-rhythm'
  | 'privacy'
  | 'story-weaver'
  | 'insights';

export type AppMode = 'senior' | 'family';

export type TextSize = 'md' | 'lg' | 'xl' | '2xl';
export type ContrastMode = 'normal' | 'high';
export type MotionMode = 'full' | 'reduced';

export interface AccessibilitySettings {
  textSize: TextSize;
  contrast: ContrastMode;
  motion: MotionMode;
  voiceFirst: boolean;
}
