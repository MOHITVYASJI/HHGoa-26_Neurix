export const BUILDER_CLASSES = [
  'AUTONOMOUS ARCHITECT',
  'PROTOCOL ALCHEMIST',
  'AGENT SMITH',
  'CODE NOMAD',
  'NEURAL BUILDER',
  'SHIPMASTER',
  'PIXEL HACKER',
  'CHAIN EXPLORER',
  'SYSTEM ARCHITECT',
  'AI TRAILBLAZER',
  'CREATIVE MAVERICK',
  'PRODUCT ARCHITECT',
  'CODE NECROMANCER',
  'MODEL MAGICIAN',
  'INFRA NINJA',
  'DATA ALCHEMIST',
  'STACK SAMURAI',
  'VIBE ENGINEER',
  'ZERO-TO-ONE BUILDER',
  'FULL STACK WIZARD',
  'DEGEN ARCHITECT',
  'PROMPT WHISPERER',
  'CODE WHISPERER',
  'CIRCUIT BREAKER',
] as const;

export const EVENT = {
  name: 'Hacker House Goa 2026',
  shortName: 'HH Goa \'26',
  dates: '28–31 OCT 2026',
  datesFull: '28–31 October 2026',
  location: 'Goa, India',
  builderCount: 247,
  studio: '2:47PM Studio',
  year: '2026',
  hashtag: '#FrameInGoa',
  hashtagSecondary: '#HackerHouseGoa',
} as const;

export const SHARE_CAPTION = `Just got my Hacker House Goa 2026 Builder ID ⚡🌴

AI × Crypto × Builders.
See you in Goa.

#FrameInGoa #HackerHouseGoa`;

export const UPLOAD_CONFIG = {
  maxSizeBytes: 10 * 1024 * 1024, // 10MB
  maxSizeMB: 10,
  acceptedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'],
  acceptedExtensions: '.jpg,.jpeg,.png,.webp,.heic,.heif',
  displayTypes: 'JPG · PNG · WEBP · HEIC',
} as const;

export const CARD_DIMENSIONS = {
  previewWidth: 420,
  previewHeight: 600,
  renderScale: 3,
  get renderWidth() { return this.previewWidth * this.renderScale; },
  get renderHeight() { return this.previewHeight * this.renderScale; },
} as const;

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'BUILDER ID', href: '#generator' },
  { label: 'PFP FRAME', href: '#generator' },
  { label: 'ABOUT', href: '#why-goa' },
  { label: 'FAQS', href: '#faqs' },
] as const;

export const EXAMPLE_BUILDERS = [
  { name: 'ANANYA S.', role: 'UI/UX DESIGNER • PRODUCT', builderClass: 'CREATIVE MAVERICK' },
  { name: 'RISHABH J.', role: 'BLOCKCHAIN • SOLIDITY • WEB3', builderClass: 'PROTOCOL ALCHEMIST' },
  { name: 'DEV PATEL', role: 'FULL STACK • AI • CLOUD', builderClass: 'CODE WHISPERER' },
  { name: 'SNEHA R.', role: 'DATA SCIENTIST • ML ENGINEER', builderClass: 'MODEL MAGICIAN' },
  { name: 'ARYAN R.', role: 'BACKEND • DEVOPS • CLOUD', builderClass: 'INFRA NINJA' },
] as const;

export const WORKFLOW_STEPS = [
  { number: '01', title: 'UPLOAD', description: 'Add your photo' },
  { number: '02', title: 'CUSTOMIZE', description: 'Add your details' },
  { number: '03', title: 'GENERATE', description: 'Get your ID' },
  { number: '04', title: 'SHARE', description: 'Post & flex' },
] as const;
