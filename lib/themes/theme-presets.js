/**
 * Advanced Theme System - Preset Themes
 */

export const themePresets = [
  {
    id: 'modern-dark',
    name: 'Modern Dark',
    category: 'professional',
    colors: {
      background: '#0F172A',
      secondary: '#1E293B',
      accent: '#3B82F6',
      text: '#F1F5F9',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    buttonStyle: 'rounded-xl',
    animation: 'fade',
    font: 'Inter',
  },
  {
    id: 'sunset-gradient',
    name: 'Sunset Gradient',
    category: 'creative',
    colors: {
      background: '#FF6B6B',
      secondary: '#FFE66D',
      accent: '#4ECDC4',
      text: '#FFFFFF',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    buttonStyle: 'rounded-full',
    animation: 'slide',
    font: 'Poppins',
  },
  {
    id: 'minimal-white',
    name: 'Minimal White',
    category: 'minimal',
    colors: {
      background: '#FFFFFF',
      secondary: '#F7F7F7',
      accent: '#000000',
      text: '#1A1A1A',
    },
    gradient: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    buttonStyle: 'rounded-md',
    animation: 'none',
    font: 'Helvetica',
  },
  {
    id: 'neon-cyber',
    name: 'Neon Cyber',
    category: 'creative',
    colors: {
      background: '#0a0a0a',
      secondary: '#1a1a1a',
      accent: '#00ff88',
      text: '#ffffff',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    buttonStyle: 'rounded-lg',
    animation: 'glow',
    font: 'Roboto Mono',
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    category: 'professional',
    colors: {
      background: '#0077B6',
      secondary: '#00B4D8',
      accent: '#90E0EF',
      text: '#FFFFFF',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    buttonStyle: 'rounded-2xl',
    animation: 'wave',
    font: 'Lato',
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    category: 'nature',
    colors: {
      background: '#1B4332',
      secondary: '#2D6A4F',
      accent: '#52B788',
      text: '#D8F3DC',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    buttonStyle: 'rounded-xl',
    animation: 'fade',
    font: 'Merriweather',
  },
  {
    id: 'pastel-dream',
    name: 'Pastel Dream',
    category: 'soft',
    colors: {
      background: '#FFE5EC',
      secondary: '#FFC2D1',
      accent: '#FB6F92',
      text: '#2D3748',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    buttonStyle: 'rounded-full',
    animation: 'bounce',
    font: 'Quicksand',
  },
  {
    id: 'corporate-blue',
    name: 'Corporate Blue',
    category: 'professional',
    colors: {
      background: '#1E3A8A',
      secondary: '#3B82F6',
      accent: '#60A5FA',
      text: '#F3F4F6',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    buttonStyle: 'rounded-lg',
    animation: 'fade',
    font: 'Open Sans',
  },
];

export const themeCategories = [
  { id: 'all', name: 'All Themes', icon: '🎨' },
  { id: 'professional', name: 'Professional', icon: '💼' },
  { id: 'creative', name: 'Creative', icon: '🎭' },
  { id: 'minimal', name: 'Minimal', icon: '✨' },
  { id: 'nature', name: 'Nature', icon: '🌿' },
  { id: 'soft', name: 'Soft', icon: '🌸' },
];

export const animationTypes = [
  { id: 'none', name: 'None', description: 'No animation' },
  { id: 'fade', name: 'Fade In', description: 'Gentle fade effect' },
  { id: 'slide', name: 'Slide Up', description: 'Slide from bottom' },
  { id: 'bounce', name: 'Bounce', description: 'Bouncy entrance' },
  { id: 'glow', name: 'Glow', description: 'Glowing effect' },
  { id: 'wave', name: 'Wave', description: 'Wave animation' },
];

export const fontOptions = [
  { id: 'inter', name: 'Inter', category: 'sans-serif' },
  { id: 'roboto', name: 'Roboto', category: 'sans-serif' },
  { id: 'poppins', name: 'Poppins', category: 'sans-serif' },
  { id: 'lato', name: 'Lato', category: 'sans-serif' },
  { id: 'open-sans', name: 'Open Sans', category: 'sans-serif' },
  { id: 'montserrat', name: 'Montserrat', category: 'sans-serif' },
  { id: 'raleway', name: 'Raleway', category: 'sans-serif' },
  { id: 'merriweather', name: 'Merriweather', category: 'serif' },
  { id: 'playfair', name: 'Playfair Display', category: 'serif' },
  { id: 'roboto-mono', name: 'Roboto Mono', category: 'monospace' },
  { id: 'courier', name: 'Courier New', category: 'monospace' },
  { id: 'quicksand', name: 'Quicksand', category: 'display' },
  { id: 'pacifico', name: 'Pacifico', category: 'handwriting' },
];

const themeConfig = {
  themePresets,
  themeCategories,
  animationTypes,
  fontOptions,
};
export default themeConfig;
