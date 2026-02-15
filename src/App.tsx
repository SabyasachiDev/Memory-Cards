import { useState } from 'react';
import { Card } from '@/components/Card';
import { GameStats } from '@/components/GameStats';
import { WinModal } from '@/components/WinModal';
import { ThemeSelector } from '@/components/ThemeSelector';
import { DifficultySelector } from '@/components/DifficultySelector';
import { useGame } from '@/hooks/useGame';
import { themes, difficultySettings } from '@/data/themes';
import { Difficulty, Theme } from '@/types/game';
import { cn } from '@/utils/cn';

export function App() {
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0]);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const { cards, moves, time, isWon, handleCardClick, resetGame } = useGame(
    currentTheme,
    difficulty
  );

  const isSpaceTheme = currentTheme.name === 'Space';
  const gridCols = difficultySettings[difficulty].gridCols;

  const handleThemeChange = (theme: Theme) => {
    setCurrentTheme(theme);
  };

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
  };

  return (
    <div
      className={cn(
        'min-h-screen py-6 px-4 transition-all duration-500',
        `bg-gradient-to-br ${currentTheme.bgGradient}`
      )}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1
            className={cn(
              'text-3xl sm:text-4xl md:text-5xl font-bold mb-2',
              isSpaceTheme ? 'text-white' : 'text-white drop-shadow-lg'
            )}
          >
            🧠 Memory Game
          </h1>
          <p
            className={cn(
              'text-sm sm:text-base',
              isSpaceTheme ? 'text-indigo-200' : 'text-white/90'
            )}
          >
            Find all matching pairs!
          </p>
        </div>

        {/* Theme Selector */}
        <div className="mb-4">
          <ThemeSelector
            themes={themes}
            currentTheme={currentTheme}
            onThemeChange={handleThemeChange}
            isSpaceTheme={isSpaceTheme}
          />
        </div>

        {/* Difficulty Selector */}
        <div className="mb-6">
          <DifficultySelector
            currentDifficulty={difficulty}
            onDifficultyChange={handleDifficultyChange}
            isSpaceTheme={isSpaceTheme}
          />
        </div>

        {/* Game Stats */}
        <div className="mb-6">
          <GameStats moves={moves} time={time} isSpaceTheme={isSpaceTheme} />
        </div>

        {/* Reset Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={resetGame}
            className={cn(
              'px-6 py-2 rounded-xl font-semibold',
              'transform transition-all duration-200',
              'hover:scale-105 active:scale-95',
              'shadow-lg',
              isSpaceTheme
                ? 'bg-slate-700 text-white hover:bg-slate-600'
                : 'bg-white/90 text-gray-800 hover:bg-white'
            )}
          >
            🔄 Reset Game
          </button>
        </div>

        {/* Game Board */}
        <div
          className={cn(
            'grid gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl',
            'backdrop-blur-sm shadow-2xl',
            isSpaceTheme ? 'bg-slate-900/50' : 'bg-white/20',
            gridCols
          )}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              theme={currentTheme}
              onClick={() => handleCardClick(card.id)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p
            className={cn(
              'text-xs sm:text-sm',
              isSpaceTheme ? 'text-indigo-300/70' : 'text-white/70'
            )}
          >
            Click on cards to flip them and find matching pairs
          </p>
        </div>
      </div>

      {/* Win Modal */}
      {isWon && (
        <WinModal
          moves={moves}
          time={time}
          onPlayAgain={resetGame}
          isSpaceTheme={isSpaceTheme}
        />
      )}
    </div>
  );
}
