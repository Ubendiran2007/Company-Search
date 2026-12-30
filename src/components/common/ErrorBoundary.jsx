import { Component } from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Unhandled application error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { darkMode } = this.props;
    const cardClass = darkMode
      ? 'border-[#294638] bg-[#172820] text-white'
      : 'border-[#D7EADF] bg-white text-[#19352A]';
    const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
    const mutedTextClass = darkMode ? 'text-gray-400' : 'text-gray-500';

    return (
      <div className="mx-auto flex max-w-2xl items-center justify-center px-4 py-20 text-center sm:px-6">
        <div
          role="alert"
          className={`w-full rounded-2xl border p-8 shadow-sm sm:p-10 ${cardClass}`}
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6A84F]/15 text-[#D6A84F]">
            <AlertTriangle size={28} />
          </div>

          <h1 className={`text-2xl font-bold ${headingClass}`}>
            Something went wrong
          </h1>

          <p className={`mx-auto mt-3 max-w-md text-sm leading-6 ${mutedTextClass}`}>
            An unexpected error occurred while rendering this section. You can
            reload the page or return to the home screen.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#103D2E]"
            >
              <RotateCcw size={16} />
              Reload Page
            </button>

            <button
              type="button"
              onClick={this.handleGoHome}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition ${
                darkMode
                  ? 'border-[#A7D7B5] text-[#A7D7B5] hover:bg-[#22392D]'
                  : 'border-[#164E3B] text-[#164E3B] hover:bg-[#E8F3EC]'
              }`}
            >
              <Home size={16} />
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
