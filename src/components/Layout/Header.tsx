import { Link, useLocation } from 'react-router-dom';
import { Home, Building2, FolderOpen, Images, Mail, Menu, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import logoImage from '../../assets/images/sys-developers-logo.webp';

export default function Header() {
  const HEADER_HEIGHT_PX = 72; // keep header height consistent for mobile panel offset
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // close menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // focus first link when opening mobile menu
  useEffect(() => {
    if (mobileMenuOpen) {
      // small timeout to wait until panel is in DOM/visible
      setTimeout(() => firstMobileLinkRef.current?.focus(), 120);
    }
  }, [mobileMenuOpen]);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About', icon: Building2 },
    { path: '/projects', label: 'Projects', icon: FolderOpen },
    { path: '/gallery', label: 'Gallery', icon: Images },
    { path: '/contact', label: 'Contact', icon: Mail },
  ];

  return (
    <header
      // keep a fixed numeric height so mobile panel can offset correctly
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-shadow duration-300 bg-[#F2D06B]/85 backdrop-blur-sm ${
        scrolled ? 'shadow-md' : ''
      }`}
      style={{ fontFamily: "'Poppins', sans-serif" }}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-full">
        <Link to="/" className="flex items-center space-x-3 group" aria-label="SYS Developers Home">
          <img
            src={logoImage}
            alt="SYS Developers Logo"
            className="h-10 md:h-12 w-auto object-contain transition-opacity group-hover:opacity-80"
            loading="eager"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                const textDiv = parent.querySelector('.logo-text') as HTMLElement;
                if (textDiv) textDiv.classList.remove('hidden');
              }
            }}
          />
          <div className="logo-text hidden">
            <span className="font-semibold text-lg md:text-xl text-black">SYS Developers</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" aria-label="Main navigation">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-1 transition-all duration-300 ${
                  isActive(link.path) ? 'text-black font-bold' : 'text-black font-semibold hover:text-white'
                }`}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <Link
          to="/contact"
          className="hidden md:inline-block px-6 py-2.5 bg-white text-black font-normal hover:text-white hover:bg-black rounded-md transition-all duration-300 shadow-md hover:shadow-lg"
          aria-label="Book a Visit"
        >
          Book a Visit
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-black hover:text-white transition-colors"
          onClick={() => setMobileMenuOpen((s) => !s)}
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Backdrop (starts below header so header stays visible) */}
      <div
        className={`fixed left-0 right-0 bottom-0 z-40 transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-60 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: `${HEADER_HEIGHT_PX}px`, backgroundColor: 'rgba(0,0,0,0.6)' }}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Mobile Panel: positioned below header so it doesn't overlap logo */}
      <aside
        id="mobile-menu"
        className={`md:hidden fixed right-0 z-50 h-[calc(100vh-72px)] w-[86%] max-w-xs bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: `${HEADER_HEIGHT_PX}px` }}
        aria-hidden={!mobileMenuOpen}
        aria-label="Mobile navigation panel"
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <Link to="/" className="flex items-center space-x-3" onClick={() => setMobileMenuOpen(false)}>
            <img src={logoImage} alt="SYS Developers Logo" className="h-8 w-auto object-contain" />
            <span className="text-sm font-semibold">SYS Developers</span>
          </Link>
          <button
            className="p-2 text-black hover:text-white"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close mobile menu"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex flex-col h-full overflow-y-auto pb-safe" aria-label="Mobile navigation links">
          {navLinks.map((link, idx) => {
            const Icon = link.icon;
            const refProp = idx === 0 ? { ref: firstMobileLinkRef } : {};
            return (
              <Link
                key={link.path}
                to={link.path}
                {...refProp}
                className={`flex items-center space-x-3 px-6 py-4 border-b text-lg transition-colors focus:outline-none ${
                  isActive(link.path)
                    ? 'bg-[#f7d65e]/10 text-[#f7d65e] font-bold'
                    : 'text-black font-semibold hover:bg-gray-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <div className="px-6 mt-4">
            <Link
              to="/contact"
              className="block w-full px-6 py-3.5 bg-white text-black font-normal hover:text-white hover:bg-black text-center transition-all duration-300 rounded-md shadow-md hover:shadow-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book a Visit
            </Link>
          </div>
        </nav>
      </aside>
    </header>
  );
}
