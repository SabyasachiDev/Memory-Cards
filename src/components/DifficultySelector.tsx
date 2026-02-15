import { Difficulty } from '@/types/game';
import { cn } from '@/utils/cn';

interface DifficultySelectorProps {
  currentDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  isSpaceTheme: boolean;
}

const difficulties: { value: Difficulty; label: string; pairs: number }[] = [
  { value: 'easy', label: 'Easy', pairs: 6 },
  { value: 'medium', label: 'Medium', pairs: 8 },
  { value: 'hard', label: 'Hard', pairs: 12 },
];

export function DifficultySelector({
  currentDifficulty,
  onDifficultyChange,
  isSpaceTheme,
}: DifficultySelectorProps) {
  return (
    <div className="flex justify-center gap-2">
      {difficulties.map(({ value, label, pairs }) => (
        <button
          key={value}
          onClick={() => onDifficultyChange(value)}
          className={cn(
            'px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200',
            'hover:scale-105 active:scale-95',
            currentDifficulty === value
              ? isSpaceTheme
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-gray-800 text-white shadow-lg'
              : isSpaceTheme
                ? 'bg-slate-700/80 text-indigo-200 hover:bg-slate-600'
                : 'bg-white/80 text-gray-700 hover:bg-white'
          )}
        >
          {label}
          <span className="ml-1 text-xs opacity-70">({pairs * 2})</span>
        </button>
      ))}
    </div>
  );
}
