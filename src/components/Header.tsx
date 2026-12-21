import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {HOUSE_NAME} from '../data/houseData';

interface HeaderProps {
  onSubmitClick: () => void;
}

const NAV_LINKS = [
  {href: '#ethos', label: 'Ethos'},
  {href: '#open-calls', label: 'Open Calls'},
  {href: '#roster', label: 'Roster'},
  {href: '#contact', label: 'Contact'},
] as const;

export function Header({onSubmitClick}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMobileSubmit = () => {
    setMenuOpen(false);
    onSubmitClick();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[rgba(242,240,234,0.1)] bg-[#09090b]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#top"
          className="font-display text-[1.45rem] font-normal tracking-[0.02em] text-[#f2f0ea] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80"
        >
          {HOUSE_NAME}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[0.875rem] text-[#b8b4aa]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#c9b896]/60 hover:text-[#f2f0ea] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSubmitClick}
            className="hidden sm:inline-flex items-center justify-center border border-[#c9b896]/55 bg-[#c9b896]/10 px-5 py-2 text-[0.8125rem] font-medium tracking-[0.02em] text-[#f2f0ea] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#c9b896] hover:text-[#09090b] cursor-pointer"
          >
            Submit Work
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center text-[#f2f0ea] hover:text-[#c9b896] transition-colors duration-200 cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[rgba(242,240,234,0.1)] bg-[#0c0c0f] px-6 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[0.95rem] text-[#b8b4aa] border-b border-[rgba(242,240,234,0.06)] hover:text-[#f2f0ea] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileSubmit}
              className="mt-4 w-full border border-[#c9b896]/60 bg-[#c9b896] px-5 py-3 text-[0.875rem] font-medium text-[#09090b] transition-colors hover:bg-[#dfd2b6] cursor-pointer"
            >
              Submit Work
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
