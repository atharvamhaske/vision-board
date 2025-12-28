export interface BoardElement {
  id: string;
  type: 'image' | 'text' | 'emoji';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  content: string;
  style?: {
    fontSize?: number;
    fontFamily?: string;
    color?: string;
    fontWeight?: string;
  };
}

export interface ExportFormat {
  name: string;
  width: number;
  height: number;
  label: string;
  description: string;
}

export const EXPORT_FORMATS: ExportFormat[] = [
  { name: 'instagram', width: 1080, height: 1080, label: 'Instagram Post', description: '1080 × 1080 px' },
  { name: 'instagram-story', width: 1080, height: 1920, label: 'Instagram Story', description: '1080 × 1920 px' },
  { name: 'phone-wallpaper', width: 1080, height: 1920, label: 'Phone Wallpaper', description: '1080 × 1920 px' },
  { name: 'desktop-wallpaper', width: 1920, height: 1080, label: 'Desktop Wallpaper', description: '1920 × 1080 px' },
  { name: 'a4-print', width: 2480, height: 3508, label: 'A4 Printout', description: '2480 × 3508 px (300 DPI)' },
];

export const CUTE_EMOJIS = [
  '✨', '💖', '🌸', '🦋', '🌈', '⭐', '💫', '🌙', '☀️', '🌺',
  '🌷', '🌻', '🍀', '🌿', '🍃', '🦄', '🐰', '🐱', '🐻', '🦊',
  '💕', '💗', '💝', '💘', '❤️', '🧡', '💛', '💚', '💙', '💜',
  '🎀', '🎁', '🎈', '🎉', '🎊', '🍰', '🧁', '🍩', '🍪', '🍭',
  '☁️', '🌤️', '🌊', '🏖️', '🌴', '🏔️', '🌅', '🌄', '🎨', '📸',
  '💐', '🌹', '🥀', '🌼', '🌾', '🍂', '🍁', '❄️', '⚡', '🔥',
  '👑', '💎', '🔮', '🪄', '✈️', '🚀', '🎭', '🎪', '🎠', '🎡',
  '🧸', '🎵', '🎶', '🎤', '🎧', '📚', '✏️', '🖌️', '💌', '📝'
];

export const FONT_OPTIONS = [
  { name: 'Quicksand', value: 'Quicksand, sans-serif' },
  { name: 'Playfair Display', value: 'Playfair Display, serif' },
  { name: 'Georgia', value: 'Georgia, serif' },
  { name: 'Comic Sans', value: 'Comic Sans MS, cursive' },
  { name: 'Arial', value: 'Arial, sans-serif' },
];

export const COLOR_OPTIONS = [
  '#000000', '#FFFFFF', '#EC4899', '#8B5CF6', '#3B82F6',
  '#10B981', '#F59E0B', '#EF4444', '#6366F1', '#14B8A6',
  '#F97316', '#84CC16', '#06B6D4', '#A855F7', '#F43F5E'
];
