export interface UserProfile {
  name: string;
  age: number;
  greeting: string;
  avatar: string;
  location: string;
}

export const MEENA: UserProfile = {
  name: 'Meena',
  age: 67,
  greeting: 'Good morning, Meena',
  avatar: 'M',
  location: 'Bandra, Mumbai',
};

export interface TodayItem {
  slot: 'now' | 'next' | 'later';
  title: string;
  detail: string;
  time: string;
  icon: string;
  done?: boolean;
}

export const TODAY_ITEMS: TodayItem[] = [
  { slot: 'now', title: 'Morning tea & newspaper', detail: 'A calm start to your day', time: '7:30 AM', icon: 'Coffee', done: true },
  { slot: 'now', title: 'Blood pressure check', detail: 'Log today’s reading in Life Pulse', time: '8:15 AM', icon: 'HeartPulse' },
  { slot: 'next', title: 'Video call with Aarav', detail: 'Your grandson — he’s been waiting to chat', time: '10:00 AM', icon: 'Video' },
  { slot: 'next', title: 'Walk in the park', detail: '15 minutes — gentle and easy', time: '11:00 AM', icon: 'Footprints' },
  { slot: 'later', title: 'Listen to Rabindra Sangeet', detail: 'Your saved playlist', time: '2:00 PM', icon: 'Music' },
  { slot: 'later', title: 'Wisdom Exchange session', detail: 'Teaching pickle-making to Riya', time: '4:30 PM', icon: 'GraduationCap' },
  { slot: 'later', title: 'Evening prayers', detail: 'Quiet time by the window', time: '6:30 PM', icon: 'Sun' },
];

export interface LifePulseCheck {
  label: string;
  icon: string;
  prompt: string;
  options: { label: string; value: number; tone: string }[];
}

export const LIFE_PULSE_CHECKS: LifePulseCheck[] = [
  {
    label: 'How is your body feeling?',
    icon: 'HeartPulse',
    prompt: 'Take a moment. How does your body feel right now?',
    options: [
      { label: 'Tired or sore', value: 1, tone: 'terracotta' },
      { label: 'A little stiff', value: 2, tone: 'saffron' },
      { label: 'Comfortable', value: 3, tone: 'olive' },
      { label: 'Energised', value: 4, tone: 'olive' },
    ],
  },
  {
    label: 'How is your mood today?',
    icon: 'Smile',
    prompt: 'Close your eyes for a second. How are you feeling inside?',
    options: [
      { label: 'Low or worried', value: 1, tone: 'terracotta' },
      { label: 'Quiet', value: 2, tone: 'saffron' },
      { label: 'Content', value: 3, tone: 'olive' },
      { label: 'Cheerful', value: 4, tone: 'olive' },
    ],
  },
  {
    label: 'Did you rest well?',
    icon: 'Moon',
    prompt: 'How was your sleep last night?',
    options: [
      { label: 'Poorly', value: 1, tone: 'terracotta' },
      { label: 'Broken', value: 2, tone: 'saffron' },
      { label: 'Fairly well', value: 3, tone: 'olive' },
      { label: 'Deeply', value: 4, tone: 'olive' },
    ],
  },
  {
    label: 'Have you eaten today?',
    icon: 'Utensils',
    prompt: 'A gentle nudge — have you had a proper meal?',
    options: [
      { label: 'Not yet', value: 1, tone: 'terracotta' },
      { label: 'A little', value: 2, tone: 'saffron' },
      { label: 'Yes, well', value: 3, tone: 'olive' },
      { label: 'Yes, heartily', value: 4, tone: 'olive' },
    ],
  },
];

export interface LifePulseReading {
  date: string;
  score: number;
  mood: number;
  body: number;
  sleep: number;
  nourishment: number;
}

export const LIFE_PULSE_HISTORY: LifePulseReading[] = [
  { date: 'Mon', score: 12, mood: 3, body: 3, sleep: 3, nourishment: 3 },
  { date: 'Tue', score: 11, mood: 3, body: 2, sleep: 3, nourishment: 3 },
  { date: 'Wed', score: 13, mood: 4, body: 3, sleep: 3, nourishment: 3 },
  { date: 'Thu', score: 10, mood: 2, body: 3, sleep: 2, nourishment: 3 },
  { date: 'Fri', score: 14, mood: 4, body: 4, sleep: 3, nourishment: 3 },
  { date: 'Sat', score: 15, mood: 4, body: 4, sleep: 4, nourishment: 3 },
  { date: 'Sun', score: 13, mood: 4, body: 3, sleep: 3, nourishment: 3 },
];

export interface MemoryEntry {
  id: string;
  title: string;
  year: string;
  caption: string;
  category: string;
  photo: string;
  voiceStory?: boolean;
}

export const MEMORIES: MemoryEntry[] = [
  { id: 'm1', title: 'Wedding day', year: '1982', caption: 'Ravi and I, so young and shy', category: 'Milestones', photo: 'wedding', voiceStory: true },
  { id: 'm2', title: 'First house', year: '1989', caption: 'Our little flat in Bandra', category: 'Home', photo: 'house', voiceStory: true },
  { id: 'm3', title: 'Aarav’s birth', year: '1998', caption: 'The day I became a grandmother', category: 'Family', photo: 'baby', voiceStory: true },
  { id: 'm4', title: 'Kerala backwaters', year: '2005', caption: 'The trip we never forgot', category: 'Travel', photo: 'kerala' },
  { id: 'm5', title: 'Diwali at home', year: '2015', caption: 'The whole family, all together', category: 'Celebrations', photo: 'diwali', voiceStory: true },
  { id: 'm6', title: 'My pickle recipe', year: 'Always', caption: 'Mango pickle — taught by Amma', category: 'Craft', photo: 'pickle' },
  { id: 'm7', title: 'Garden bloom', year: '2021', caption: 'My jasmine finally flowered', category: 'Home', photo: 'garden' },
  { id: 'm8', title: 'College graduation', year: '1979', caption: 'First in the family to graduate', category: 'Milestones', photo: 'graduation', voiceStory: true },
];

export interface ScamExample {
  id: string;
  title: string;
  channel: string;
  date: string;
  body: string;
  redFlags: string[];
  plainExplanation: string;
  verdict: 'safe' | 'suspicious' | 'dangerous';
}

export const SCAM_EXAMPLES: ScamExample[] = [
  {
    id: 's1',
    title: 'Bank "OTP" message',
    channel: 'SMS',
    date: 'Today, 9:12 AM',
    body: 'Dear customer, your account is blocked. Share OTP 4821 to restore access. Reply now or lose funds.',
    redFlags: [
      'A real bank never asks for your OTP',
      'Creates urgency — "reply now or lose funds"',
      'No official bank name or number',
    ],
    plainExplanation: 'This is a dangerous scam. No bank will ever ask you for a one-time password. Delete it and do not reply.',
    verdict: 'dangerous',
  },
  {
    id: 's2',
    title: 'Lottery prize message',
    channel: 'WhatsApp',
    date: 'Yesterday',
    body: 'Congratulations! You have won 25 lakh in KBC lottery. Click link to claim your prize today.',
    redFlags: [
      'You did not enter any lottery',
      'Asks you to click an unknown link',
      'Too good to be true',
    ],
    plainExplanation: 'This is a scam. There is no prize. Clicking the link can steal your money. Block the sender.',
    verdict: 'dangerous',
  },
  {
    id: 's3',
    title: 'Delivery notification',
    channel: 'SMS',
    date: '2 days ago',
    body: 'Your package from Amazon has been delivered at the front door. Track at amazon.in/track.',
    redFlags: [],
    plainExplanation: 'This looks like a normal delivery message. No suspicious requests. Safe to keep.',
    verdict: 'safe',
  },
  {
    id: 's4',
    title: 'Courier "customs charge"',
    channel: 'SMS',
    date: 'Today, 11:40 AM',
    body: 'Your parcel is held at customs. Pay Rs. 250 processing fee to release. Pay here: bit.ly/customs-pay',
    redFlags: [
      'Unexpected parcel you may not have ordered',
      'Asks for payment via a shortened link',
      'Customs does not message this way',
    ],
    plainExplanation: 'This is suspicious. If you are not expecting a parcel, do not pay anything. Check with the real courier company directly.',
    verdict: 'suspicious',
  },
];

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  avatar: string;
  lastSeen: string;
}

export const FAMILY: FamilyMember[] = [
  { id: 'f1', name: 'Aarav', relation: 'Grandson', avatar: 'A', lastSeen: 'Online now' },
  { id: 'f2', name: 'Priya', relation: 'Daughter', avatar: 'P', lastSeen: '20 min ago' },
  { id: 'f3', name: 'Ravi', relation: 'Husband', avatar: 'R', lastSeen: '2 hours ago' },
  { id: 'f4', name: 'Kiran', relation: 'Sister', avatar: 'K', lastSeen: 'Yesterday' },
];

export interface FamilyMessage {
  id: string;
  fromId: string;
  text: string;
  time: string;
  type: 'text' | 'photo' | 'memory';
  photo?: string;
}

export const FAMILY_MESSAGES: FamilyMessage[] = [
  { id: 'fm1', fromId: 'f1', text: 'Aaji, look at my science project! I got first prize 🏆', time: '9:05 AM', type: 'text' },
  { id: 'fm2', fromId: 'f2', text: 'Ma, I’ll come by at 5 with your favourite sweets', time: '8:30 AM', type: 'text' },
  { id: 'fm3', fromId: 'f1', text: 'Missing you', time: 'Yesterday', type: 'photo', photo: 'aarav-project' },
  { id: 'fm4', fromId: 'f4', text: 'Sending you Amma’s old recipe — found it in her notebook', time: 'Yesterday', type: 'memory' },
];

export interface SkillOffer {
  id: string;
  title: string;
  offeredBy: 'senior' | 'youth';
  teacher: string;
  teacherAge: number;
  category: string;
  description: string;
  duration: string;
  sessions: number;
  enrolled: number;
  rating: number;
}

export const SKILL_EXCHANGES: SkillOffer[] = [
  { id: 'w1', title: 'Traditional Mango Pickle Making', offeredBy: 'senior', teacher: 'Meena', teacherAge: 67, category: 'Cooking', description: 'Learn the 3-generation family recipe, start to finish.', duration: '45 min', sessions: 2, enrolled: 14, rating: 4.9 },
  { id: 'w2', title: 'Using WhatsApp Video Calls', offeredBy: 'youth', teacher: 'Riya', teacherAge: 22, category: 'Technology', description: 'Call your family face-to-face, with confidence.', duration: '30 min', sessions: 1, enrolled: 31, rating: 4.8 },
  { id: 'w3', title: 'Knitting Warm Scarves', offeredBy: 'senior', teacher: 'Kusum', teacherAge: 71, category: 'Craft', description: 'From first stitch to a finished winter scarf.', duration: '60 min', sessions: 3, enrolled: 9, rating: 5.0 },
  { id: 'w4', title: 'Spotting Online Scams', offeredBy: 'youth', teacher: 'Aditya', teacherAge: 25, category: 'Safety', description: 'Recognise dangerous messages before you reply.', duration: '25 min', sessions: 1, enrolled: 42, rating: 4.7 },
  { id: 'w5', title: 'Classical Raag Singing', offeredBy: 'senior', teacher: 'Mr. Iyer', teacherAge: 74, category: 'Music', description: 'The basics of a morning raag, gently taught.', duration: '50 min', sessions: 4, enrolled: 18, rating: 4.9 },
  { id: 'w6', title: 'Paying Bills Online Safely', offeredBy: 'youth', teacher: 'Sneha', teacherAge: 24, category: 'Technology', description: 'Pay electricity and phone bills without worry.', duration: '20 min', sessions: 1, enrolled: 27, rating: 4.6 },
];

export interface CommunityEvent {
  id: string;
  title: string;
  type: string;
  location: string;
  distance: string;
  datetime: string;
  attendees: number;
  accessible: boolean;
  icon: string;
}

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  { id: 'e1', title: 'Morning Yoga in the Park', type: 'Wellbeing', location: 'Carter Road Garden', distance: '5 min walk', datetime: 'Tomorrow, 7:00 AM', attendees: 22, accessible: true, icon: 'Footprints' },
  { id: 'e2', title: 'Kirtan & Bhajan Evening', type: 'Music', location: 'Shiv Temple Hall', distance: '10 min walk', datetime: 'Friday, 6:30 PM', attendees: 45, accessible: true, icon: 'Music' },
  { id: 'e3', title: 'Tea & Stories Circle', type: 'Social', location: 'NEST Community Centre', distance: '3 min walk', datetime: 'Saturday, 4:00 PM', attendees: 16, accessible: true, icon: 'Coffee' },
  { id: 'e4', title: 'Watercolour Painting Class', type: 'Craft', location: 'Arts Studio', distance: '8 min walk', datetime: 'Sunday, 11:00 AM', attendees: 12, accessible: true, icon: 'Palette' },
  { id: 'e5', title: 'Memory Walk & Heritage Talk', type: 'Social', location: 'Bandra Fort', distance: '15 min walk', datetime: 'Next Monday, 5:30 PM', attendees: 28, accessible: false, icon: 'MapPin' },
];

export interface TrustedContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  avatar: string;
}

export const TRUSTED_CIRCLE: TrustedContact[] = [
  { id: 't1', name: 'Ravi', relation: 'Husband', phone: '+91 98XXX 12345', avatar: 'R' },
  { id: 't2', name: 'Priya', relation: 'Daughter', phone: '+91 98XXX 67890', avatar: 'P' },
  { id: 't3', name: 'Kiran', relation: 'Sister', phone: '+91 98XXX 22222', avatar: 'K' },
  { id: 't4', name: 'Dr. Mehta', relation: 'Doctor', phone: '+91 22XXX 33445', avatar: 'D' },
];

export interface AcademyLesson {
  id: string;
  title: string;
  duration: string;
  level: 'Beginner' | 'Gentle' | 'Confident';
  completed: boolean;
  summary: string;
  icon: string;
}

export const ACADEMY_LESSONS: AcademyLesson[] = [
  { id: 'a1', title: 'What is an OTP and why is it secret?', duration: '4 min', level: 'Beginner', completed: true, summary: 'Understand one-time passwords in plain words.', icon: 'KeyRound' },
  { id: 'a2', title: 'How to spot a fake message', duration: '6 min', level: 'Gentle', completed: true, summary: 'Five simple signs that a message is not real.', icon: 'ShieldCheck' },
  { id: 'a3', title: 'Creating a strong, memorable password', duration: '5 min', level: 'Beginner', completed: false, summary: 'A password you can remember and no one can guess.', icon: 'Lock' },
  { id: 'a4', title: 'Safe video calls with family', duration: '7 min', level: 'Gentle', completed: false, summary: 'Answer calls confidently and avoid strangers.', icon: 'Video' },
  { id: 'a5', title: 'Understanding app permissions', duration: '6 min', level: 'Confident', completed: false, summary: 'When an app asks for access — when to say yes.', icon: 'Settings' },
  { id: 'a6', title: 'Shopping online without worry', duration: '8 min', level: 'Confident', completed: false, summary: 'Safe payments and trusted websites.', icon: 'ShoppingBag' },
];

export interface MemorySpot {
  id: string;
  item: string;
  location: string;
  detail: string;
  icon: string;
  lastUpdated: string;
}

export const MEMORY_SPOTS: MemorySpot[] = [
  { id: 'sp1', item: 'House keys', location: 'Ceramic bowl by the door', detail: 'The blue painted bowl on the shoe rack', icon: 'KeyRound', lastUpdated: 'Today' },
  { id: 'sp2', item: 'Medicines', location: 'Kitchen shelf, top right', detail: 'Next to the sugar jar, in the white box', icon: 'Pill', lastUpdated: 'Today' },
  { id: 'sp3', item: 'Passport', location: 'Bedroom cupboard, drawer 2', detail: 'Inside the red envelope', icon: 'BookUser', lastUpdated: '2 weeks ago' },
  { id: 'sp4', item: 'Reading glasses', location: 'Bedside table', detail: 'Next to the lamp', icon: 'Glasses', lastUpdated: 'Today' },
  { id: 'sp5', item: 'Pension documents', location: 'Study desk, bottom drawer', detail: 'In the green folder marked "Pension"', icon: 'FileText', lastUpdated: 'Last month' },
  { id: 'sp6', item: 'Gold bangles', location: 'Wardrobe safe', detail: 'Combination: your birthday, as agreed with Ravi', icon: 'Gem', lastUpdated: '3 months ago' },
];

export interface RhythmBlock {
  id: string;
  time: string;
  title: string;
  icon: string;
  type: 'morning' | 'midday' | 'evening' | 'night';
  suggested?: boolean;
}

export const RHYTHM_BLOCKS: RhythmBlock[] = [
  { id: 'r1', time: '6:30 AM', title: 'Wake gently & stretch', icon: 'Sun', type: 'morning' },
  { id: 'r2', time: '7:00 AM', title: 'Tea & morning prayers', icon: 'Coffee', type: 'morning' },
  { id: 'r3', time: '8:00 AM', title: 'Medicines & breakfast', icon: 'Pill', type: 'morning' },
  { id: 'r4', time: '10:00 AM', title: 'Call family or a friend', icon: 'Phone', type: 'midday', suggested: true },
  { id: 'r5', time: '11:00 AM', title: 'Short walk', icon: 'Footprints', type: 'midday' },
  { id: 'r6', time: '1:00 PM', title: 'Lunch & rest', icon: 'Utensils', type: 'midday' },
  { id: 'r7', time: '4:30 PM', title: 'Hobby or Wisdom Exchange', icon: 'Sparkles', type: 'evening', suggested: true },
  { id: 'r8', time: '6:30 PM', title: 'Evening tea & prayers', icon: 'Coffee', type: 'evening' },
  { id: 'r9', time: '9:00 PM', title: 'Wind down & lights off', icon: 'Moon', type: 'night' },
];

export interface BrainGame {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'trivia' | 'memory' | 'word' | 'math';
}

export const BRAIN_GAMES: BrainGame[] = [
  { id: 'g1', title: 'Memory Match', description: 'Find the matching pairs', icon: 'LayoutGrid', type: 'memory' },
  { id: 'g2', title: 'Quick Trivia', description: 'Gentle questions about the world', icon: 'HelpCircle', type: 'trivia' },
  { id: 'g3', title: 'Word Bloom', description: 'Make words from letters', icon: 'Type', type: 'word' },
  { id: 'g4', title: 'Number Garden', description: 'Simple sums at your pace', icon: 'Calculator', type: 'math' },
];

export const TRIVIA_QUESTIONS = [
  { q: 'Which festival is known as the festival of lights?', options: ['Holi', 'Diwali', 'Eid', 'Pongal'], answer: 1 },
  { q: 'How many continents are there on Earth?', options: ['5', '6', '7', '8'], answer: 2 },
  { q: 'What is the national bird of India?', options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'], answer: 0 },
  { q: 'Which ocean is the largest?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], answer: 3 },
  { q: 'Who wrote the play "Romeo and Juliet"?', options: ['Tagore', 'Shakespeare', 'Tolstoy', 'Dickens'], answer: 1 },
];

export interface DigitalDoc {
  id: string;
  title: string;
  type: 'bill' | 'form' | 'message';
  source: string;
  date: string;
  original: string;
  simplified: { label: string; text: string }[];
  actionNeeded: boolean;
  actionSummary?: string;
}

export const DIGITAL_DOCS: DigitalDoc[] = [
  {
    id: 'd1',
    title: 'Electricity Bill',
    type: 'bill',
    source: 'BEST Electricity',
    date: '28 Aug',
    original: 'Consumption charges: Rs. 1,240.00. Fixed charges: Rs. 180.00. Electricity duty: Rs. 62.00. Total amount due: Rs. 1,482.00. Due date: 15-Sep-2026. Bill no: 8841290. Late payment surcharge applicable after due date.',
    simplified: [
      { label: 'What this is', text: 'Your monthly electricity bill.' },
      { label: 'Total to pay', text: 'Rs. 1,482' },
      { label: 'Pay by', text: '15 September 2026' },
      { label: 'What happens if late', text: 'A small extra charge is added.' },
    ],
    actionNeeded: true,
    actionSummary: 'Pay Rs. 1,482 before 15 September to avoid extra charges.',
  },
  {
    id: 'd2',
    title: 'Bank Statement Note',
    type: 'message',
    source: 'State Bank',
    date: '26 Aug',
    original: 'Your savings account interest for the quarter ending 30-Jun-2026 has been credited. TDS deducted under section 194A: Rs. 0. Net interest credited: Rs. 312.40. Account ending XXXX-4521.',
    simplified: [
      { label: 'What this is', text: 'Good news — your savings earned interest.' },
      { label: 'Interest added', text: 'Rs. 312.40' },
      { label: 'Tax deducted', text: 'None' },
      { label: 'Which account', text: 'Ending in 4521' },
    ],
    actionNeeded: false,
  },
  {
    id: 'd3',
    title: 'Pension Form',
    type: 'form',
    source: 'Pension Office',
    date: '20 Aug',
    original: 'Form 10-D for life certificate submission. Required fields: Name, PPO number, date of birth, Aadhaar number, bank account details, and a fresh life certificate. Submit before 30-Nov-2026 to continue pension disbursement without interruption.',
    simplified: [
      { label: 'What this is', text: 'A form to confirm you are alive and well — needed to keep receiving your pension.' },
      { label: 'What you need', text: 'Your PPO number, Aadhaar, and bank details.' },
      { label: 'Deadline', text: '30 November 2026' },
      { label: 'What happens if you miss it', text: 'Your pension may pause until you submit it.' },
    ],
    actionNeeded: true,
    actionSummary: 'Submit the life certificate before 30 November to keep your pension flowing.',
  },
];

export interface PrivacyControl {
  id: string;
  label: string;
  description: string;
  sharedWith: string;
  enabled: boolean;
  icon: string;
}

export const PRIVACY_CONTROLS: PrivacyControl[] = [
  { id: 'p1', label: 'Health readings', description: 'Share Life Pulse scores with family', sharedWith: 'Priya & Ravi', enabled: true, icon: 'HeartPulse' },
  { id: 'p2', label: 'Daily routine', description: 'Let family see your My Rhythm schedule', sharedWith: 'Priya', enabled: false, icon: 'Clock' },
  { id: 'p3', label: 'Photos & memories', description: 'Family can view your Memory Lane', sharedWith: 'All family', enabled: true, icon: 'Images' },
  { id: 'p4', label: 'Location for safety', description: 'Share location only during Help alerts', sharedWith: 'Trusted Circle', enabled: true, icon: 'MapPin' },
  { id: 'p5', label: 'Scam reports', description: 'Let family see messages you flagged', sharedWith: 'Priya', enabled: false, icon: 'ShieldCheck' },
  { id: 'p6', label: 'Finances', description: 'Share Digital Explainer summaries', sharedWith: 'No one', enabled: false, icon: 'Wallet' },
];

export const JUST_ASK_SUGGESTIONS = [
  'What time is my next activity?',
  'How do I make a video call to Aarav?',
  'Remind me to take my medicine at 8pm',
  'What is a good gentle exercise for the morning?',
  'Tell me a story from my Memory Lane',
  'Is this message safe?',
];

export const JUST_ASK_RESPONSES: Record<string, string> = {
  'What time is my next activity?': 'Your next activity is a video call with your grandson Aarav at 10:00 AM. Would you like me to set a gentle reminder 5 minutes before?',
  'How do I make a video call to Aarav?': 'Of course. Open Family Bridge, tap on Aarav’s photo, then press the green video button. I can walk you through it step by step when you’re ready.',
  'Remind me to take my medicine at 8pm': 'Done. I’ll gently remind you at 8:00 PM tonight to take your evening medicine. It will show on your Today screen too.',
  'What is a good gentle exercise for the morning?': 'A lovely start is a 10-minute walk around your building, or gentle arm circles and ankle rolls while sitting. Shall I add it to your routine?',
  'Tell me a story from my Memory Lane': 'One of your favourites — your wedding day in 1982. You\u2019ve saved a voice story about how shy you both were. Would you like to listen to it?',
  'Is this message safe?': 'I can help with that. Open Scam Lens and paste or read the message aloud. I’ll explain in plain words whether it’s safe or something to be careful about.',
};

export const JASMINE_MEMORY_CARDS = [
  { emoji: 'Jasmine', pair: 'Jasmine', id: 'j1' },
  { emoji: 'Mango', pair: 'Mango', id: 'm1' },
  { emoji: 'Kite', pair: 'Kite', id: 'k1' },
  { emoji: 'Lotus', pair: 'Lotus', id: 'l1' },
  { emoji: 'Diya', pair: 'Diya', id: 'd1' },
  { emoji: 'Peacock', pair: 'Peacock', id: 'p1' },
];

// ============ SAGE — Contextual AI Companion ============

export interface SageContext {
  view: string;
  greeting: string;
  tip: string;
  insight: string;
  action: { label: string; target: string };
}

export const SAGE_CONTEXTS: Record<string, SageContext> = {
  today: {
    view: 'Today',
    greeting: 'Meena, you have a lovely day ahead. Aarav is waiting to talk to you at 10.',
    tip: 'You completed your morning tea. Your blood pressure check is next — just tap the circle when done.',
    insight: 'You have been more active on days you start with a walk. The park looks inviting today.',
    action: { label: 'Plan your walk', target: 'my-rhythm' },
  },
  'life-pulse': {
    view: 'Life Pulse',
    greeting: 'A gentle check-in. Take your time — there are no wrong answers.',
    tip: 'Your sleep has been a little lighter this week. That is perfectly normal.',
    insight: 'Your mood scores go up on days you speak with family. Would you like to call someone today?',
    action: { label: 'Call a family member', target: 'family-bridge' },
  },
  'just-ask': {
    view: 'Just Ask',
    greeting: 'I am right here. Speak or type — I understand both.',
    tip: 'Try asking me to explain something confusing, or to remind you about something.',
    insight: 'You asked about scams last week — I can check any new message for you in Scam Lens.',
    action: { label: 'Open Scam Lens', target: 'scam-lens' },
  },
  'memory-lane': {
    view: 'Memory Lane',
    greeting: 'These are your treasured moments. Would you like me to weave them into a story?',
    tip: 'Tap any photo with a voice icon to hear yourself tell the story.',
    insight: 'You have 4 voice stories saved. Your wedding day story is the one you listen to most.',
    action: { label: 'Weave a story', target: 'story-weaver' },
  },
  'scam-lens': {
    view: 'Scam Lens',
    greeting: 'Show me any message that feels strange. I will explain it plainly.',
    tip: 'You can read the message aloud, or paste the text here.',
    insight: 'You have successfully flagged 3 dangerous scams. You are getting better at this.',
    action: { label: 'Learn more in Academy', target: 'academy' },
  },
  'family-bridge': {
    view: 'Family Bridge',
    greeting: 'Aarav is online right now. He would love to hear from you.',
    tip: 'Tap the green video button to see his face while you talk.',
    insight: 'You and Aarav talk every 2 days on average. He always sounds brighter after.',
    action: { label: 'Video call Aarav', target: 'family-bridge' },
  },
  'wisdom-exchange': {
    view: 'Wisdom Exchange',
    greeting: 'Your pickle-making class has 14 people eager to learn from you.',
    tip: 'You can teach at your own pace — there is no rush.',
    insight: 'Seniors who teach report feeling 40% more purposeful. You are giving a gift.',
    action: { label: 'See your class', target: 'wisdom-exchange' },
  },
  nearby: {
    view: 'Nearby & Together',
    greeting: 'There is a lovely tea and stories circle on Saturday, just 3 minutes away.',
    tip: 'All marked activities have seating and quiet spaces.',
    insight: 'You joined 2 community events last month and your mood scores were higher those weeks.',
    action: { label: 'Join the tea circle', target: 'nearby' },
  },
  safety: {
    view: 'Safety',
    greeting: 'You are safe. Your trusted circle is always one tap away.',
    tip: 'Press and hold the Emergency button if you ever need urgent help.',
    insight: 'You have checked in as Okay every morning this week. That is reassuring for your family.',
    action: { label: 'Send I am Okay', target: 'safety' },
  },
  'digital-explainer': {
    view: 'Digital Explainer',
    greeting: 'Your electricity bill is due on the 15th. I can break it down for you.',
    tip: 'Paste any confusing letter or bill — I will tell you exactly what to do.',
    insight: 'You have simplified 3 documents this month. The pension form still needs your attention.',
    action: { label: 'Review pension form', target: 'digital-explainer' },
  },
  academy: {
    view: 'NEST Academy',
    greeting: 'You have completed 2 lessons. You are becoming quite the digital safety expert.',
    tip: 'Each lesson is under 8 minutes. You can pause and come back anytime.',
    insight: 'Completing safety lessons has made you 60% better at spotting scams.',
    action: { label: 'Continue learning', target: 'academy' },
  },
  'memory-finder': {
    view: 'Memory Finder',
    greeting: 'Need to find something? Just ask — I remember where everything is kept.',
    tip: 'You can search by name, like "passport" or "keys".',
    insight: 'You look up your reading glasses most often. They are on your bedside table.',
    action: { label: 'Find my glasses', target: 'memory-finder' },
  },
  'brain-garden': {
    view: 'Brain Garden',
    greeting: 'A few minutes of play keeps the mind nimble. Which game feels right today?',
    tip: 'There are no wrong answers — just a gentle stretch.',
    insight: 'Your trivia scores have improved 20% over the past month. Your memory is sharp.',
    action: { label: 'Play trivia', target: 'brain-garden' },
  },
  'my-rhythm': {
    view: 'My Rhythm',
    greeting: 'Your day flows beautifully. Would you like me to suggest a gentle addition?',
    tip: 'A good afternoon nap between 1 and 2 helps your evening energy.',
    insight: 'You follow 85% of your routine on days you wake before 7. Early starts suit you.',
    action: { label: 'See suggestions', target: 'my-rhythm' },
  },
  privacy: {
    view: 'Privacy',
    greeting: 'You are in full control. Nothing is shared unless you choose it.',
    tip: 'You can change any of these settings at any time.',
    insight: 'You share health readings with Priya and Ravi. This helps them care for you better.',
    action: { label: 'Review sharing', target: 'privacy' },
  },
  'story-weaver': {
    view: 'Story Weaver',
    greeting: 'I can turn your memories into beautiful stories. Shall we begin?',
    tip: 'Pick a theme and I will weave your photos and voice stories into a narrated tale.',
    insight: 'You have 8 memories and 4 voice stories — enough to create something truly special.',
    action: { label: 'Weave a story', target: 'story-weaver' },
  },
  insights: {
    view: 'Wellbeing Insights',
    greeting: 'I have been noticing some gentle patterns in your days. Let me share them.',
    tip: 'These insights come from your Life Pulse check-ins and daily activity.',
    insight: 'The more you check in, the better I understand your rhythm.',
    action: { label: 'Do today\u2019s check-in', target: 'life-pulse' },
  },
};

// ============ STORY WEAVER — AI Life Story Generation ============

export interface StoryTheme {
  id: string;
  title: string;
  description: string;
  icon: string;
  memories: string[];
  gradient: string;
}

export const STORY_THEMES: StoryTheme[] = [
  {
    id: 'love',
    title: 'A Life of Love',
    description: 'From your wedding day to the family you built together',
    icon: 'Heart',
    memories: ['m1', 'm3', 'm5'],
    gradient: 'from-terracotta-300 via-saffron-200 to-terracotta-100',
  },
  {
    id: 'home',
    title: 'The Places We Called Home',
    description: 'From your first flat to the garden that finally bloomed',
    icon: 'Flower2',
    memories: ['m2', 'm7', 'm6'],
    gradient: 'from-olive-300 via-olive-100 to-saffron-50',
  },
  {
    id: 'journey',
    title: 'My Life\u2019s Journey',
    description: 'From college graduation to the wisdom you carry today',
    icon: 'Star',
    memories: ['m8', 'm1', 'm4', 'm5'],
    gradient: 'from-saffron-300 via-terracotta-200 to-terracotta-100',
  },
  {
    id: 'craft',
    title: 'The Things My Hands Made',
    description: 'Pickle recipes, jasmine gardens, and a lifetime of making',
    icon: 'PenTool',
    memories: ['m6', 'm7'],
    gradient: 'from-olive-200 via-saffron-100 to-terracotta-50',
  },
];

export interface StoryChapter {
  title: string;
  text: string;
  memoryId?: string;
}

export const STORY_CHAPTERS: Record<string, StoryChapter[]> = {
  love: [
    { title: 'Chapter One: A Shy Beginning', text: 'It was 1982. The flowers were marigold and jasmine, and Meena was so shy she could barely look up. Ravi stood beside her, equally nervous, equally certain. In that quiet moment, two lives became one.', memoryId: 'm1' },
    { title: 'Chapter Two: A Grandmother is Born', text: 'Sixteen years later, the house filled with cries of joy. Aarav had arrived. Meena held her grandson for the first time, and her heart grew a room it did not know it had. She whispered a blessing into his ear, a tradition passed from her own grandmother.', memoryId: 'm3' },
    { title: 'Chapter Three: All Together', text: 'Diwali 2015. The diyas lined every windowsill. Ravi, Priya, Aarav, Kiran — everyone under one roof, the way it should be. Meena looked around at the faces glowing in candlelight and thought: this is what I built. This is my life\u2019s work.', memoryId: 'm5' },
  ],
  home: [
    { title: 'Chapter One: Our First Home', text: '1989. A small flat in Bandra, with paint that peeled and a kitchen that smelled of turmeric and hope. It was not much, but it was theirs. Meena hung a jasmine plant on the balcony and said, "One day this will bloom."', memoryId: 'm2' },
    { title: 'Chapter Two: Amma\u2019s Recipe', text: 'The mango pickle recipe was not written down. It lived in Amma\u2019s hands, in the way she knew exactly when the oil was ready by its smell. Meena watched, and learned, and eventually her hands knew too. Some things are not taught — they are inherited.', memoryId: 'm6' },
    { title: 'Chapter Three: The Jasmine Blooms', text: 'Thirty-two years. For thirty-two years, Meena watered that jasmine plant. Moved it, repotted it, talked to it. And in 2021, on a Tuesday morning, a single white flower opened. Meena cried. Some things just take time.', memoryId: 'm7' },
  ],
  journey: [
    { title: 'Chapter One: First in the Family', text: '1979. Meena walked across a stage in a white sari, a scroll in her hand. Her father wept in the third row. She was the first in the family to graduate. She did not know it then, but she was opening a door for everyone who came after.', memoryId: 'm8' },
    { title: 'Chapter Two: A Marriage Begins', text: 'Three years later, she married Ravi. They had nothing but each other and a belief that things would work out. They were right, though it took patience, and there were hard days. But the good days outnumbered them.', memoryId: 'm1' },
    { title: 'Chapter Three: The Backwaters', text: '2005. Kerala. The backwaters were still as glass, and the coconut trees leaned down to touch the water. Ravi fell asleep on the boat, and Meena sat quietly, watching the world drift by. She thought: I want to remember this forever.', memoryId: 'm4' },
    { title: 'Chapter Four: The Full Table', text: 'Diwali 2015. Every chair was taken. Laughter bounced off the walls. Meena looked at the table — full of food, full of family, full of love — and knew that this was the destination. Every road had led here.', memoryId: 'm5' },
  ],
  craft: [
    { title: 'Chapter One: The Pickle Legacy', text: 'Amma never measured anything. A handful of this, a pinch of that, and somehow it was always perfect. Meena spent years trying to write the recipe down, but her hands already knew. Now she teaches it to Riya, and the tradition continues.', memoryId: 'm6' },
    { title: 'Chapter Two: The Patient Gardener', text: 'The jasmine plant was a test of faith. Thirty-two years of watering, waiting, hoping. And then one morning — a single bloom. Meena learned that some of the most beautiful things in life simply cannot be rushed.', memoryId: 'm7' },
  ],
};

// ============ WELLBEING INSIGHTS — AI Pattern Detection ============

export interface InsightCard {
  id: string;
  type: 'positive' | 'observation' | 'suggestion' | 'celebration';
  title: string;
  body: string;
  icon: string;
  data?: { label: string; value: string; trend: 'up' | 'down' | 'steady' }[];
  action?: { label: string; target: string };
}

export const INSIGHT_CARDS: InsightCard[] = [
  {
    id: 'i1',
    type: 'celebration',
    title: 'You have been more active this week',
    body: 'Your daily step count has increased by 22% compared to last week. The morning walks are making a real difference — your body scores are up too.',
    icon: 'TrendingUp',
    data: [
      { label: 'Steps (avg)', value: '3,240', trend: 'up' },
      { label: 'Body score', value: '3.4/4', trend: 'up' },
      { label: 'Active days', value: '5 of 7', trend: 'up' },
    ],
  },
  {
    id: 'i2',
    type: 'positive',
    title: 'Family calls lift your mood',
    body: 'I noticed your mood scores are highest on days you speak with Aarav or Priya. On call days, your mood averages 4.0, compared to 2.8 on quiet days.',
    icon: 'Heart',
    data: [
      { label: 'Mood on call days', value: '4.0/4', trend: 'up' },
      { label: 'Mood on quiet days', value: '2.8/4', trend: 'steady' },
    ],
    action: { label: 'Call Aarav now', target: 'family-bridge' },
  },
  {
    id: 'i3',
    type: 'observation',
    title: 'Your sleep has been lighter lately',
    body: 'Over the past 5 days, your sleep scores have dipped slightly — averaging 2.6 out of 4. This often happens with weather changes. A warm cup of milk before bed might help.',
    icon: 'Moon',
    data: [
      { label: 'Sleep (this week)', value: '2.6/4', trend: 'down' },
      { label: 'Sleep (last week)', value: '3.1/4', trend: 'steady' },
    ],
    action: { label: 'Adjust evening routine', target: 'my-rhythm' },
  },
  {
    id: 'i4',
    type: 'suggestion',
    title: 'A gentle reminder about meals',
    body: 'On 3 days this week, your nourishment score was low. Eating a proper breakfast seems to help your whole day — your energy is consistently higher when you do.',
    icon: 'Utensils',
    data: [
      { label: 'Days with breakfast', value: '4 of 7', trend: 'steady' },
      { label: 'Energy after breakfast', value: '3.5/4', trend: 'up' },
    ],
    action: { label: 'Add breakfast reminder', target: 'my-rhythm' },
  },
  {
    id: 'i5',
    type: 'celebration',
    title: 'Your scam-spotting skills are improving',
    body: 'You correctly identified all 3 scam messages this week without help. Two months ago, you flagged only 1 of 3. You are becoming a digital safety expert.',
    icon: 'ShieldCheck',
    data: [
      { label: 'Scams spotted (this week)', value: '3 of 3', trend: 'up' },
      { label: 'Scams spotted (2 months ago)', value: '1 of 3', trend: 'steady' },
    ],
    action: { label: 'Continue in Academy', target: 'academy' },
  },
  {
    id: 'i6',
    type: 'suggestion',
    title: 'Community events boost your wellbeing',
    body: 'The two weeks you joined community activities, your overall Life Pulse score was 14 and 15 — your highest of the month. Being around others clearly nourishes you.',
    icon: 'Users',
    data: [
      { label: 'Score with events', value: '14.5 avg', trend: 'up' },
      { label: 'Score without events', value: '11.2 avg', trend: 'steady' },
    ],
    action: { label: 'Find nearby events', target: 'nearby' },
  },
];

// Extended Life Pulse history for insights
export const LIFE_PULSE_30DAY: { week: string; score: number; mood: number; body: number; sleep: number; nourishment: number; social: number }[] = [
  { week: 'Week 1', score: 11, mood: 3, body: 2, sleep: 3, nourishment: 3, social: 2 },
  { week: 'Week 2', score: 12, mood: 3, body: 3, sleep: 3, nourishment: 3, social: 3 },
  { week: 'Week 3', score: 14, mood: 4, body: 3, sleep: 2, nourishment: 3, social: 4 },
  { week: 'Week 4', score: 13, mood: 4, body: 4, sleep: 3, nourishment: 3, social: 3 },
];
