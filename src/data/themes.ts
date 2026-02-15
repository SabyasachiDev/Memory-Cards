import { Theme } from '@/types/game';

export const themes: Theme[] = [
  {
    name: 'Animals',
    emojis: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'],
    bgGradient: 'from-emerald-400 via-teal-500 to-cyan-600',
    cardBg: 'bg-white',
    cardBack: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    accent: 'emerald',
    textColor: 'text-emerald-900',
  },
  {
    name: 'Food',
    emojis: ['🍕', '🍔', '🍟', '🌭', '🍿', '🧁', '🍩', '🍪', '🎂', '🍰', '🧀', '🥐'],
    bgGradient: 'from-orange-400 via-amber-500 to-yellow-500',
    cardBg: 'bg-white',
    cardBack: 'bg-gradient-to-br from-orange-500 to-amber-600',
    accent: 'orange',
    textColor: 'text-orange-900',
  },
  {
    name: 'Space',
    emojis: ['🚀', '🛸', '🌍', '🌙', '⭐', '☄️', '🪐', '👽', '🛰️', '🌌', '🔭', '👨‍🚀'],
    bgGradient: 'from-indigo-900 via-purple-900 to-slate-900',
    cardBg: 'bg-slate-800',
    cardBack: 'bg-gradient-to-br from-indigo-600 to-purple-700',
    accent: 'indigo',
    textColor: 'text-indigo-100',
  },
  {
    name: 'Sports',
    emojis: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏓', '🏸', '🥊', '🏆', '🎯', '🎳'],
    bgGradient: 'from-blue-500 via-cyan-500 to-teal-500',
    cardBg: 'bg-white',
    cardBack: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    accent: 'blue',
    textColor: 'text-blue-900',
  },
  {
    name: 'Nature',
    emojis: ['🌸', '🌺', '🌻', '🌹', '🌷', '🌱', '🌲', '🍀', '🍁', '🌈', '🦋', '🐝'],
    bgGradient: 'from-pink-400 via-rose-500 to-red-500',
    cardBg: 'bg-white',
    cardBack: 'bg-gradient-to-br from-pink-500 to-rose-600',
    accent: 'pink',
    textColor: 'text-pink-900',
  },
];

export const difficultySettings = {
  easy: { pairs: 6, gridCols: 'grid-cols-3 sm:grid-cols-4' },
  medium: { pairs: 8, gridCols: 'grid-cols-4' },
  hard: { pairs: 12, gridCols: 'grid-cols-4 sm:grid-cols-6' },
};
