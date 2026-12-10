import Moon from '@icons/moon-dark-theme-svgrepo-com.svg?react';
import Sun from '@icons/sun-light-theme-svgrepo-com.svg?react';
import useTheme from '@/hooks/useTheme';

const ThemeToggle = () => {
  const { resolvedTheme, handleTheme } = useTheme();

  const isDark: boolean = resolvedTheme === 'dark';

  const visible: string = 'scale-100 rotate-0 opacity-100';
  const notVisible: string = 'scale-0 -rotate-90 opacity-0';

  return (
    <button
      data-cy="button"
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      className="group w-20 flex-none rounded-full border-2 border-border-bold bg-bg-surface p-1 text-text-muted hover:border-accent hover:bg-bg-main hover:text-text-main focus-visible:outline-2 focus-visible:outline-accent"
      onClick={() => handleTheme(isDark ? 'light' : 'dark')}
    >
      <div
        data-cy="toggle"
        aria-hidden="true"
        className={`relative size-8 ${isDark ? '' : 'translate-x-full'}`}
      >
        <Moon
          data-cy="moon"
          className={`absolute inset-0 h-full w-full transition-all duration-300 ease-in-out motion-reduce:transition-none ${isDark ? `${visible} group-hover:translate-x-1` : notVisible}`}
        />
        <Sun
          data-cy="sun"
          className={`absolute inset-0 h-full w-full transition-all duration-300 ease-in-out motion-reduce:transition-none ${isDark ? notVisible : `${visible} group-hover:-translate-x-1`}`}
        />
      </div>
    </button>
  );
};
export default ThemeToggle;
