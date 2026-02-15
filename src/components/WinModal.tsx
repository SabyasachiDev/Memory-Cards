import { cn } from '@/utils/cn';

interface WinModalProps {
  moves: number;
  time: number;
  onPlayAgain: () => void;
  isSpaceTheme: boolean;
}

export function WinModal({ moves, time, onPlayAgain, isSpaceTheme }: WinModalProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 p-4">
      <div
        className={cn(
          'p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full',
          'transform animate-bounce-in',
          isSpaceTheme ? 'bg-slate-800 text-white' : 'bg-white text-gray-800'
        )}
      >
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold mb-2">You Won!</h2>
        <p className={cn('text-lg mb-6', isSpaceTheme ? 'text-indigo-200' : 'text-gray-600')}>
          Congratulations on completing the game!
        </p>
        
        <div className="flex justify-center gap-8 mb-6">
          <div>
            <div className={cn('text-sm', isSpaceTheme ? 'text-indigo-300' : 'text-gray-500')}>
              Moves
            </div>
            <div className="text-2xl font-bold">{moves}</div>
          </div>
          <div>
            <div className={cn('text-sm', isSpaceTheme ? 'text-indigo-300' : 'text-gray-500')}>
              Time
            </div>
            <div className="text-2xl font-bold font-mono">{formatTime(time)}</div>
          </div>
        </div>

        <button
          onClick={onPlayAgain}
          className={cn(
            'w-full py-3 px-6 rounded-xl font-semibold text-lg',
            'transform transition-all duration-200',
            'hover:scale-105 active:scale-95',
            isSpaceTheme
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
              : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
          )}
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
