import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Hexagon } from 'lucide-react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Solutions', path: '/solutions' },
  { name: 'Products', path: '/products' },
  { name: 'Innovation Hub', path: '/innovation-hub' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b',
        isScrolled ? 'bg-black/20 backdrop-blur-xl border-white/5 h-20' : 'bg-transparent border-transparent pt-4 pb-2 h-24'
      )}
    >
      <div className="w-full h-full px-6 md:px-10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group z-50">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-sm flex items-center justify-center font-bold text-xs tracking-tighter shadow-lg shadow-blue-500/20 text-white">BN</div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 whitespace-nowrap">BIONARES <span className="font-light opacity-60">BUSINESS</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-[11px] font-medium tracking-[0.2em] uppercase transition-colors relative group",
                location.pathname === link.path ? "text-blue-400" : "text-slate-400 hover:text-blue-400"
              )}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-2 left-0 right-0 h-px bg-blue-400"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <span className="text-[10px] text-blue-400 font-mono tracking-widest uppercase animate-pulse">● Systems Online</span>
          <Link
            to="/contact"
            className="btn-sm-primary whitespace-nowrap"
          >
            BOOK CONSULTATION
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-0 pt-24 bg-background z-40 px-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-2xl font-display font-medium text-white border-b border-border pb-4"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-8 flex flex-col gap-4">
              <Link
                to="/contact"
                className="w-full py-4 text-center rounded-full text-lg font-medium bg-white text-black"
              >
                Book Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
