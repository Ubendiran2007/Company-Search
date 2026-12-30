import { Moon, Sun } from 'lucide-react';

const ThemeToggle = ({ darkMode, onToggle }) => {
  const label = darkMode ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={darkMode}
      title={label}
      className={`rounded-xl border p-2.5 transition ${
        darkMode
          ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
          : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
      }`}
    >
      {darkMode ? (
        <Sun size={20} aria-hidden="true" />
      ) : (
        <Moon size={20} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
