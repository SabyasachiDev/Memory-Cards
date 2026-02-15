import { useState, useCallback, useEffect, useRef } from 'react';
import { Card, Theme, Difficulty } from '@/types/game';
import { difficultySettings } from '@/data/themes';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function useGame(theme: Theme, difficulty: Difficulty) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const timerRef = useRef<number | null>(null);

  const initializeGame = useCallback(() => {
    const { pairs } = difficultySettings[difficulty];
    const selectedEmojis = shuffleArray(theme.emojis).slice(0, pairs);
    const cardPairs = [...selectedEmojis, ...selectedEmojis];
    const shuffledCards = shuffleArray(cardPairs).map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isMatched: false,
    }));
    
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setTime(0);
    setIsPlaying(false);
    setIsWon(false);
    setIsLocked(false);
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [theme, difficulty]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    if (isPlaying && !isWon) {
      timerRef.current = window.setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, isWon]);

  const handleCardClick = useCallback((cardId: number) => {
    if (isLocked || isWon) return;
    
    const clickedCard = cards.find((card) => card.id === cardId);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;
    
    if (!isPlaying) {
      setIsPlaying(true);
    }

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);
    
    setCards((prev) =>
      prev.map((card) =>
        card.id === cardId ? { ...card, isFlipped: true } : card
      )
    );

    if (newFlippedCards.length === 2) {
      setMoves((prev) => prev + 1);
      setIsLocked(true);
      
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);
      
      if (firstCard && secondCard && firstCard.emoji === secondCard.emoji) {
        // Match found
        setTimeout(() => {
          setCards((prev) => {
            const updated = prev.map((card) =>
              card.id === firstId || card.id === secondId
                ? { ...card, isMatched: true }
                : card
            );
            
            // Check for win
            if (updated.every((card) => card.isMatched)) {
              setIsWon(true);
              setIsPlaying(false);
            }
            
            return updated;
          });
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === firstId || card.id === secondId
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  }, [cards, flippedCards, isLocked, isPlaying, isWon]);

  const resetGame = useCallback(() => {
    initializeGame();
  }, [initializeGame]);

  return {
    cards,
    moves,
    time,
    isWon,
    handleCardClick,
    resetGame,
  };
}
