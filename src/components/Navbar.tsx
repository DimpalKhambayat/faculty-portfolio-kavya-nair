import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type NavSectionId } from '../data/profileData';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: NavSectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const mainLinks = NAV_ITEMS.filter((item) => item.id !== 'contact');

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8F3EC]/95 backdrop-blur-md border-b border-[#302B28]/10'
          : 'bg-[#F8F3EC] border-b border-[#302B28]/8'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-[4.25rem] flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#302B28] whitespace-nowrap shrink-0 hover:text-[#9A553A] transition-colors"
        >
          Ms. Kavya Nair
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {mainLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#9A553A]'
                    : 'text-[#302B28]/80 hover:text-[#302B28]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#B86F52] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            aria-current={activeSection === 'contact' ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'contact'
                ? 'bg-[#302B28] text-[#FFFFFF]'
                : 'bg-[#9A553A] text-[#FFFFFF] hover:bg-[#302B28]'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#302B28] hover:bg-[#302B28]/5 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#302B28]/10 bg-[#FFFFFF]"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-6xl mx-auto px-5 py-4 flex flex-col divide-y divide-[#302B28]/8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 text-[15px] font-medium flex items-center justify-between transition-colors ${
                    isActive ? 'text-[#9A553A]' : 'text-[#302B28] hover:text-[#9A553A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#9A553A]">Viewing</span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
