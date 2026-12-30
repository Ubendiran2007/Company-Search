import { Moon, Sun } from 'lucide-react';

const ThemeToggle = ({ darkMode, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className={`rounded-xl border p-2.5 transition ${
        darkMode
          ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
          : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
      }`}
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

export default ThemeToggle;
