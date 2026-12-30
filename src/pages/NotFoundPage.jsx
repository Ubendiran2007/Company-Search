import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFoundPage = ({ darkMode }) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-14 text-center sm:px-6 sm:py-20">
      <div className={`w-full rounded-2xl border p-6 shadow-sm sm:p-10 ${cardClass}`}>
        <p className="text-6xl font-extrabold text-[#D6A84F]">404</p>

        <h1 className={`mt-4 text-2xl font-bold sm:text-3xl ${headingClass}`}>
          Page Not Found
        </h1>

        <p className={`mx-auto mt-3 max-w-md text-sm leading-6 ${mutedTextClass}`}>
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved. Use one of the links below to get back on track.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#103D2E]"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            to="/search"
            className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-medium transition ${
              darkMode
                ? 'border-[#A7D7B5] text-[#A7D7B5] hover:bg-[#22392D]'
                : 'border-[#164E3B] text-[#164E3B] hover:bg-[#E8F3EC]'
            }`}
          >
            <Search size={17} />
            Search Companies
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
