export interface ThemeConfig {
  id: string;
  name: string;
  description: string;
  bg: string;
  cardBg: string;
  text: string;
  textMuted: string;
  border: string;
  heroBg: string;
  buttonStyle: string;
  previewBg: string;
  previewCard: string;
  previewAccent: string;
}

export const themes: Record<string, ThemeConfig> = {
  'modern-dark': {
    id: 'modern-dark',
    name: 'Modern Dark',
    description: 'Dark backgrounds, glass morphism cards, violet accents. Clean and professional.',
    bg: 'bg-zinc-950',
    cardBg: 'bg-zinc-800/50 backdrop-blur-xl border border-zinc-700/50',
    text: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    border: 'border-zinc-700/50',
    heroBg: 'bg-gradient-to-br from-violet-500/10 to-transparent',
    buttonStyle: 'bg-violet-500 hover:bg-violet-600 text-white',
    previewBg: '#09090b',
    previewCard: '#27272a80',
    previewAccent: '#8b5cf6',
  },
  'bento-grid': {
    id: 'bento-grid',
    name: 'Bento Grid',
    description: 'Modular box-based layout inspired by tech dashboards. Bold typography.',
    bg: 'bg-zinc-950',
    cardBg: 'bg-zinc-900 border border-zinc-800',
    text: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    border: 'border-zinc-800',
    heroBg: 'bg-zinc-900',
    buttonStyle: 'bg-white text-black hover:bg-zinc-200',
    previewBg: '#09090b',
    previewCard: '#18181b',
    previewAccent: '#ffffff',
  },
  'dopamine-pop': {
    id: 'dopamine-pop',
    name: 'Dopamine Pop',
    description: 'Hyper-saturated neon colors, electric gradients. High energy, youthful.',
    bg: 'bg-gradient-to-br from-fuchsia-950 via-purple-950 to-cyan-950',
    cardBg: 'bg-white/10 backdrop-blur-lg border border-white/20',
    text: 'text-white',
    textMuted: 'text-white/70',
    border: 'border-white/20',
    heroBg: 'bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500',
    buttonStyle: 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600',
    previewBg: '#1a0533',
    previewCard: '#ffffff1a',
    previewAccent: '#ec4899',
  },
  'organic-flow': {
    id: 'organic-flow',
    name: 'Organic Flow',
    description: 'Soft gradients, rounded shapes, glassmorphism, flowing curves. Natural.',
    bg: 'bg-gradient-to-br from-emerald-50 to-teal-50',
    cardBg: 'bg-white/70 backdrop-blur-xl border border-emerald-200/50',
    text: 'text-emerald-950',
    textMuted: 'text-emerald-700',
    border: 'border-emerald-200/50',
    heroBg: 'bg-gradient-to-br from-emerald-100 to-teal-100',
    buttonStyle: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    previewBg: '#ecfdf5',
    previewCard: '#ffffffb3',
    previewAccent: '#059669',
  },
  'bold-type': {
    id: 'bold-type',
    name: 'Bold Type',
    description: 'Expressive typography as the hero. Oversized headlines, editorial feel.',
    bg: 'bg-neutral-50',
    cardBg: 'bg-white border border-neutral-200',
    text: 'text-neutral-900',
    textMuted: 'text-neutral-500',
    border: 'border-neutral-200',
    heroBg: 'bg-neutral-100',
    buttonStyle: 'bg-neutral-900 hover:bg-neutral-800 text-white',
    previewBg: '#fafafa',
    previewCard: '#ffffff',
    previewAccent: '#171717',
  },
  'hand-crafted': {
    id: 'hand-crafted',
    name: 'Hand Crafted',
    description: 'Hand-drawn accents, sketchy borders, warm earthy tones. Authentic.',
    bg: 'bg-amber-50',
    cardBg: 'bg-white border-2 border-dashed border-amber-200',
    text: 'text-amber-950',
    textMuted: 'text-amber-700',
    border: 'border-amber-200',
    heroBg: 'bg-gradient-to-br from-amber-100 to-orange-50',
    buttonStyle: 'bg-amber-600 hover:bg-amber-700 text-white',
    previewBg: '#fffbeb',
    previewCard: '#ffffff',
    previewAccent: '#d97706',
  },
  'luxury-minimal': {
    id: 'luxury-minimal',
    name: 'Luxury Minimal',
    description: 'Clean backgrounds, serif fonts, lots of whitespace. High-end feel.',
    bg: 'bg-stone-50',
    cardBg: 'bg-white shadow-sm border border-stone-200/50',
    text: 'text-stone-900',
    textMuted: 'text-stone-500',
    border: 'border-stone-200/50',
    heroBg: 'bg-stone-100',
    buttonStyle: 'bg-stone-900 hover:bg-stone-800 text-white',
    previewBg: '#fafaf9',
    previewCard: '#ffffff',
    previewAccent: '#b8860b',
  },
};

export const fontOptions = {
  heading: [
    'Inter',
    'Playfair Display',
    'Space Grotesk',
    'Caveat',
    'Bebas Neue',
    'Merriweather',
    'Poppins',
  ],
  body: [
    'Inter',
    'Open Sans',
    'Lora',
    'Nunito',
    'Source Sans Pro',
  ],
};

export function getThemeConfig(themeId: string): ThemeConfig {
  return themes[themeId] || themes['modern-dark'];
}

export function getBorderRadiusClass(radius: string): string {
  switch (radius) {
    case 'sharp': return 'rounded-none';
    case 'rounded': return 'rounded-xl';
    case 'pill': return 'rounded-full';
    default: return 'rounded-xl';
  }
}

export function getCardStyleClasses(style: string, themeId: string): string {
  const theme = getThemeConfig(themeId);
  switch (style) {
    case 'glass': return 'bg-white/10 backdrop-blur-xl border border-white/20';
    case 'solid': return theme.cardBg;
    case 'outline': return `bg-transparent border-2 ${theme.border}`;
    case 'floating': return `${theme.cardBg} shadow-xl shadow-black/10`;
    default: return theme.cardBg;
  }
}
