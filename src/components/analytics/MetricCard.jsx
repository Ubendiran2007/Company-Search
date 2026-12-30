const MetricCard = ({
  icon: Icon,
  value,
  label,
  sublabel,
  accent = 'green',
  darkMode,
}) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820] hover:border-[#A7D7B5]/50'
    : 'border-[#D7EADF] bg-white hover:border-[#164E3B]/35';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  const iconWrapClass =
    accent === 'gold'
      ? darkMode
        ? 'bg-[#D6A84F]/20 text-[#D6A84F]'
        : 'bg-[#D6A84F]/15 text-[#9A6F1C]'
      : darkMode
        ? 'bg-[#22392D] text-[#A7D7B5]'
        : 'bg-[#E8F3EC] text-[#164E3B]';

  return (
    <div
      className={`group rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardClass}`}
    >
      {Icon && (
        <div
          className={`mb-3 inline-flex rounded-xl p-2.5 transition-transform duration-200 group-hover:scale-105 ${iconWrapClass}`}
        >
          <Icon size={20} aria-hidden="true" />
        </div>
      )}

      <p className={`text-2xl font-extrabold tabular-nums ${headingClass}`}>
        {value}
      </p>

      <p className={`mt-1 text-sm font-semibold ${mutedTextClass}`}>{label}</p>

      {sublabel && (
        <p className={`mt-1 text-xs ${mutedTextClass}`}>{sublabel}</p>
      )}
    </div>
  );
};

export default MetricCard;
