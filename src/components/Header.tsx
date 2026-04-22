import { useState, useEffect } from 'react';
import { Shield, Menu, X } from 'lucide-react';

const navItems = [
  { label: '关于我们', href: '#about' },
  { label: '技术培训', href: '#training' },
  { label: 'CTF 赛事', href: '#ctf' },
  { label: '核心成员', href: '#members' },
  { label: '加入我们', href: '#join' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
      style={{ height: 80 }}
    >
      <div className="section-container h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Shield className="w-8 h-8 text-[#00E5FF] transition-transform duration-300 group-hover:scale-110" />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold tracking-wider text-white">
              SYUCT
            </span>
            <span className="font-mono-code text-xs text-[#00E5FF] tracking-widest opacity-70">
              CSA
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="relative text-sm font-medium tracking-wide text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-300 group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#00E5FF] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden glass-nav border-t border-[rgba(0,229,255,0.1)]">
          <nav className="flex flex-col py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-8 py-3 text-[rgba(255,255,255,0.8)] hover:text-white hover:bg-[rgba(0,229,255,0.05)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
