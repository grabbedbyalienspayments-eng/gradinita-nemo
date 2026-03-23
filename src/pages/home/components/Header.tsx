// Header — NEMO brand navigation with scroll-aware logo sizing
import { useState, useEffect, useRef } from 'react';

interface HeaderProps {
  onOpenModal: () => void;
}

const navLinks = [
  { label: 'Acasă', href: '#acasa' },
  { label: 'Grădinița', href: '#gradinita' },
  { label: 'Creșa', href: '#cresa' },
  { label: 'Activități', href: '#activitati' },
  { label: 'Nutriție', href: '#nutritie' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
];

const Header = ({ onOpenModal }: HeaderProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={menuRef}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${
        scrolled ? 'bg-white border-b border-nemo-sand' : 'bg-transparent'
      }`}
    >
      {/* Main nav bar */}
      <div
        className={`max-w-7xl mx-auto px-6 lg:px-8 flex items-center transition-all duration-400 ${
          scrolled ? 'h-16 justify-between' : 'h-28 lg:h-32 justify-between'
        }`}
      >
        {/* Logo */}
        <a
          href="#acasa"
          onClick={scrollToTop}
          className="flex items-center cursor-pointer flex-shrink-0 transition-all duration-400 mx-auto lg:mx-0"
          aria-label="NEMO - Acasă"
        >
          <img
            src="/images/9d685f6fa7d4.webp"
            alt="Grădinița și Creșa NEMO"
            className={`w-auto object-contain transition-all duration-400 ${
              scrolled ? 'h-10' : 'h-16 lg:h-20'
            }`}
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`px-3 py-2 text-sm font-nunito font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                scrolled
                  ? 'text-nemo-text hover:text-nemo-orange hover:bg-nemo-warm'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center ml-4">
          <button
            onClick={onOpenModal}
            className="px-5 py-2.5 bg-nemo-orange text-white font-nunito font-extrabold text-sm rounded-full hover:bg-nemo-peach transition-colors cursor-pointer whitespace-nowrap"
          >
            Programează o vizită
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden w-10 h-10 flex items-center justify-center cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Meniu"
        >
          <i
            className={`ri-${menuOpen ? 'close' : 'menu'}-line text-2xl ${
              scrolled ? 'text-nemo-dark' : 'text-white'
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-nemo-sand px-6 py-4 space-y-1 shadow-depth-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block px-4 py-2.5 text-sm font-nunito font-semibold text-nemo-text hover:text-nemo-orange hover:bg-nemo-warm rounded-lg transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={() => { setMenuOpen(false); onOpenModal(); }}
              className="w-full py-3 bg-nemo-orange text-white font-nunito font-extrabold text-sm rounded-full cursor-pointer whitespace-nowrap"
            >
              Programează o vizită
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
