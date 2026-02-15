import { Card as CardType, Theme } from '@/types/game';
import { cn } from '@/utils/cn';

interface CardProps {
  card: CardType;
  theme: Theme;
  onClick: () => void;
}

export function Card({ card, theme, onClick }: CardProps) {
  const isSpace = theme.name === 'Space';
  
  return (
    <div
      className="aspect-square cursor-pointer perspective-1000"
      onClick={onClick}
    >
      <div
        className={cn(
          'relative w-full h-full transition-transform duration-500 transform-style-preserve-3d',
          (card.isFlipped || card.isMatched) && 'rotate-y-180'
        )}
      >
        {/* Card Back */}
        <div
          className={cn(
            'absolute inset-0 w-full h-full rounded-xl backface-hidden',
            'flex items-center justify-center',
            'shadow-lg hover:shadow-xl transition-shadow duration-300',
            'border-2 border-white/20',
            theme.cardBack
          )}
        >
          <span className="text-3xl sm:text-4xl opacity-80">❓</span>
        </div>
        
        {/* Card Front */}
        <div
          className={cn(
            'absolute inset-0 w-full h-full rounded-xl backface-hidden rotate-y-180',
            'flex items-center justify-center',
            'shadow-lg',
            'border-2',
            theme.cardBg,
            isSpace ? 'border-purple-400/50' : 'border-gray-200',
            card.isMatched && 'ring-4 ring-green-400 ring-opacity-75 animate-pulse'
          )}
        >
          <span className="text-4xl sm:text-5xl md:text-6xl">{card.emoji}</span>
        </div>
      </div>
    </div>
  );
}
