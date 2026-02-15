import { cn } from '@/utils/cn';

interface GameStatsProps {
  moves: number;
  time: number;
  isSpaceTheme: boolean;
}

export function GameStats({ moves, time, isSpaceTheme }: GameStatsProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex gap-4 sm:gap-8 justify-center">
      <div
        className={cn(
          'flex flex-col items-center px-6 py-3 rounded-xl',
          isSpaceTheme
            ? 'bg-slate-800/80 text-indigo-100'
            : 'bg-white/90 text-gray-800',
          'shadow-lg backdrop-blur-sm'
        )}
      >
        <span className="text-xs sm:text-sm font-medium opacity-70">Moves</span>
        <span className="text-2xl sm:text-3xl font-bold">{moves}</span>
      </div>
      <div
        className={cn(
          'flex flex-col items-center px-6 py-3 rounded-xl',
          isSpaceTheme
            ? 'bg-slate-800/80 text-indigo-100'
            : 'bg-white/90 text-gray-800',
          'shadow-lg backdrop-blur-sm'
        )}
      >
        <span className="text-xs sm:text-sm font-medium opacity-70">Time</span>
        <span className="text-2xl sm:text-3xl font-bold font-mono">{formatTime(time)}</span>
      </div>
    </div>
  );
}
