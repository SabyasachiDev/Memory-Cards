import { Theme } from '@/types/game';
import { cn } from '@/utils/cn';

interface ThemeSelectorProps {
  themes: Theme[];
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  isSpaceTheme: boolean;
}

export function ThemeSelector({
  themes,
  currentTheme,
  onThemeChange,
  isSpaceTheme,
}: ThemeSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {themes.map((theme) => (
        <button
          key={theme.name}
          onClick={() => onThemeChange(theme)}
          className={cn(
            'px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200',
            'hover:scale-105 active:scale-95',
            currentTheme.name === theme.name
              ? cn(
                  'ring-2 ring-offset-2 shadow-lg',
                  isSpaceTheme ? 'ring-white ring-offset-slate-900' : 'ring-gray-800 ring-offset-white'
                )
              : '',
            theme.cardBack,
            'text-white'
          )}
        >
          {theme.emojis[0]} {theme.name}
        </button>
      ))}
    </div>
  );
}
