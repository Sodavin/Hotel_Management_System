import { Moon, Sun } from 'lucide-react';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';

type ThemeToggleProps = {
    transparentMode?: boolean;
    className?: string;
};

export function ThemeToggle({
    transparentMode = false,
    className,
}: ThemeToggleProps) {
    const { resolvedAppearance, updateAppearance } = useAppearance();

    const toggleTheme = () => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    };

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className={cn(
                'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
                transparentMode
                    ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                    : 'border-stone-200 bg-white/80 text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-200 dark:hover:bg-stone-800',
                className,
            )}
        >
            {resolvedAppearance === 'dark' ? (
                <Sun className="h-4 w-4 text-[#D4AD63]" />
            ) : (
                <Moon className="h-4 w-4" />
            )}
        </button>
    );
}
