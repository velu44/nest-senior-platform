import type { ViewId } from '@/types';

export interface NavItem {
  id: ViewId;
  label: string;
  short: string;
  icon: string;
  group: 'daily' | 'wellbeing' | 'connection' | 'safety' | 'learning';
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'today', label: 'Today', short: 'Today', icon: 'Sun', group: 'daily', description: 'Your day, simply laid out' },
  { id: 'life-pulse', label: 'Life Pulse', short: 'Pulse', icon: 'HeartPulse', group: 'wellbeing', description: 'A gentle daily wellbeing rhythm' },
  { id: 'just-ask', label: 'Just Ask', short: 'Ask', icon: 'MessageCircle', group: 'daily', description: 'Ask anything, by voice or text' },
  { id: 'memory-lane', label: 'Memory Lane', short: 'Memories', icon: 'Images', group: 'connection', description: 'Photos, voice stories, your timeline' },
  { id: 'scam-lens', label: 'Scam Lens', short: 'Scam Lens', icon: 'ShieldCheck', group: 'safety', description: 'Understand suspicious messages' },
  { id: 'family-bridge', label: 'Family Bridge', short: 'Family', icon: 'Users', group: 'connection', description: 'Messages and memories with family' },
  { id: 'wisdom-exchange', label: 'Wisdom Exchange', short: 'Wisdom', icon: 'GraduationCap', group: 'connection', description: 'Teach a skill, learn technology' },
  { id: 'nearby', label: 'Nearby & Together', short: 'Nearby', icon: 'MapPin', group: 'connection', description: 'Community activities near you' },
  { id: 'safety', label: 'Safety', short: 'Safety', icon: 'LifeBuoy', group: 'safety', description: "I'm Okay, Help, and your circle" },
  { id: 'digital-explainer', label: 'Digital Explainer', short: 'Explainer', icon: 'FileText', group: 'learning', description: 'Bills, forms and messages, simplified' },
  { id: 'academy', label: 'NEST Academy', short: 'Academy', icon: 'BookOpen', group: 'learning', description: 'Short digital-safety lessons' },
  { id: 'memory-finder', label: 'Memory Finder', short: 'Finder', icon: 'Search', group: 'daily', description: 'Remember where things are kept' },
  { id: 'brain-garden', label: 'Brain Garden', short: 'Garden', icon: 'Sparkles', group: 'wellbeing', description: 'Gentle games and trivia' },
  { id: 'my-rhythm', label: 'My Rhythm', short: 'Rhythm', icon: 'Clock', group: 'wellbeing', description: 'Learn and shape your routines' },
  { id: 'story-weaver', label: 'Story Weaver', short: 'Stories', icon: 'BookOpen', group: 'connection', description: 'Your memories, woven into beautiful stories' },
  { id: 'insights', label: 'Wellbeing Insights', short: 'Insights', icon: 'Sparkles', group: 'wellbeing', description: 'Gentle patterns NEST has noticed' },
  { id: 'privacy', label: 'Privacy', short: 'Privacy', icon: 'Lock', group: 'safety', description: 'You decide what family can see' },
];

export const NAV_GROUPS: Record<NavItem['group'], { label: string; order: number }> = {
  daily: { label: 'Your day', order: 0 },
  wellbeing: { label: 'Wellbeing', order: 1 },
  connection: { label: 'Connection', order: 2 },
  safety: { label: 'Safety', order: 3 },
  learning: { label: 'Learning', order: 4 },
};
