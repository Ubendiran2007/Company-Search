import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const FilterSelect = ({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  options,
  allLabel,
  darkMode,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const generatedId = useId();
  const listboxId = `${id || generatedId}-listbox`;
  const labelId = `${id || generatedId}-label`;

  const allOptions = [
    { value: '', label: allLabel },
    ...options.map((item) => ({ value: item, label: item })),
  ];

  const selectedOption =
    allOptions.find((option) => option.value === value) || allOptions[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex < 0 || !listRef.current) return;
    const activeEl = listRef.current.querySelector(
      `[data-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  const openMenu = () => {
    const selectedIdx = allOptions.findIndex(
      (option) => option.value === value
    );
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setIsOpen(true);
  };

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);
    setActiveIndex(-1);
    if (restoreFocus) {
      buttonRef.current?.focus();
    }
  };

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    closeMenu(true);
  };

  const handleKeyDown = (event) => {
    if (!isOpen) {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((prev) =>
          prev < allOptions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((prev) =>
          prev > 0 ? prev - 1 : allOptions.length - 1
        );
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(allOptions.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (activeIndex >= 0 && allOptions[activeIndex]) {
          handleSelect(allOptions[activeIndex].value);
        }
        break;
      case 'Escape':
        event.preventDefault();
        closeMenu(true);
        break;
      case 'Tab':
        closeMenu(false);
        break;
      default:
        break;
    }
  };

  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const triggerClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-white hover:border-[#A7D7B5]/70 focus:border-[#A7D7B5]'
    : 'border-[#D7EADF] bg-[#F7FAF8]/60 text-[#19352A] hover:border-[#164E3B]/50 focus:border-[#164E3B] focus:bg-white';
  const menuClass = darkMode
    ? 'border-[#365744] bg-[#172820] text-gray-200'
    : 'border-[#D7EADF] bg-white text-[#19352A]';

  return (
    <div ref={containerRef} className="relative">
      <label
        id={labelId}
        htmlFor={id}
        className={`mb-2 flex items-center gap-1.5 text-sm font-medium ${bodyTextClass}`}
      >
        {Icon && <Icon size={15} aria-hidden="true" className="text-[#78A98A]" />}
        {label}
      </label>

      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-activedescendant={
          isOpen && activeIndex >= 0
            ? `${listboxId}-opt-${activeIndex}`
            : undefined
        }
        onClick={() => (isOpen ? closeMenu(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-sm outline-none transition focus:ring-2 focus:ring-[#A7D7B5]/70 ${triggerClass}`}
      >
        <span className="truncate">{selectedOption.label}</span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 ${headingClass} ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className={`absolute left-0 right-0 top-full z-30 mt-2 max-h-60 overflow-y-auto overflow-x-hidden rounded-xl border p-1 shadow-xl ${menuClass}`}
        >
          {allOptions.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;

            return (
              <li
                key={option.value || '__all__'}
                id={`${listboxId}-opt-${index}`}
                data-index={index}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => handleSelect(option.value)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition ${
                  isSelected
                    ? darkMode
                      ? 'bg-[#22392D] font-semibold text-[#A7D7B5]'
                      : 'bg-[#E8F3EC] font-semibold text-[#164E3B]'
                    : isActive
                      ? darkMode
                        ? 'bg-[#22392D]/70 text-white'
                        : 'bg-[#F7FAF8] text-[#164E3B]'
                      : ''
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && (
                  <Check size={15} aria-hidden="true" className="shrink-0" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default FilterSelect;
