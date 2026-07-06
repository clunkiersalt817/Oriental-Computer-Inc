import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Monitor, Menu, X, Sun, Moon } from 'lucide-react';

// Pages
import HomePage from '@/pages/Home';
import AboutPage from '@/pages/About';
import IndustriesPage from '@/pages/Industries';
import TrendingLabsPage from '@/pages/TrendingLabs';
import ShopPage from '@/pages/Shop';
import ContactPage from '@/pages/Contact';

// Dark mode context
export const DarkModeContext = createContext<{
  dark: boolean;
  toggle: () => void;
}>({ dark: false, toggle: () => {} });

export const useDarkMode = () => useContext(DarkModeContext);

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Navigation component
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { dark, toggle } = useDarkMode();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'HOME' },
    { to: '/about', label: 'ABOUT US' },
    { to: '/industries', label: 'INDUSTRIES' },
    { to: '/trending-labs', label: 'TRENDING LABS' },
    { to: '/shop', label: 'OUR SHOP' },
    { to: '/contact', label: 'CONTACT US' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed w-full z-40 transition-all duration-300 glass-panel border-b-0 shadow-lg top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center relative">
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4 absolute left-0 z-10">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-700 dark:text-gray-200">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer mx-auto md:mx-0">
            <div className="glass-button p-2 rounded-xl bg-blue-600/90 text-white shadow-lg shadow-blue-500/20 hidden sm:block">
              <Monitor className="h-6 w-6" />
            </div>
            <span className="font-bold text-lg sm:text-xl tracking-tight text-gray-900 dark:text-white">
              Oriental Computer <span className="text-blue-700 dark:text-blue-400">Inc.</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex space-x-5 items-center uppercase text-sm font-semibold tracking-wider">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors ${
                  isActive(link.to)
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {/* Dark mode toggle */}
            <button
              onClick={toggle}
              className="p-2 rounded-full hover:bg-white/40 dark:hover:bg-slate-700/40 transition-colors text-gray-700 dark:text-gray-200"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-white/30 dark:border-white/10 absolute w-full shadow-2xl">
          <div className="px-4 pt-2 pb-6 space-y-2 uppercase text-sm font-bold tracking-wider">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block w-full text-left px-3 py-3 rounded-lg transition-colors ${
                  isActive(link.to)
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-white/40 dark:hover:bg-slate-700/40'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {/* Mobile dark mode toggle */}
            <button
              onClick={toggle}
              className="flex items-center gap-3 w-full text-left px-3 py-3 text-gray-700 dark:text-gray-300 hover:bg-white/40 dark:hover:bg-slate-700/40 rounded-lg"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
              {dark ? 'LIGHT MODE' : 'DARK MODE'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// Footer component
function Footer() {
  return (
    <footer className="glass-dark text-gray-400 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="text-2xl font-bold text-white tracking-tight">
              Oriental Computer <span className="text-blue-500">Inc.</span>
            </span>
            <p className="mt-2 text-sm max-w-sm text-gray-500">
              Green Computing & Digital Library Solutions for Educational and Healthcare Excellence.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm font-medium">
            <div className="flex flex-col gap-2">
              <span className="text-white font-bold mb-2">Quick Links</span>
              <Link to="/" className="hover:text-white text-left transition-colors">Home</Link>
              <Link to="/industries" className="hover:text-white text-left transition-colors">Client Directory</Link>
              <Link to="/contact" className="hover:text-white text-left transition-colors">Contact Us</Link>
            </div>
            <div className="flex flex-col gap-2 text-left">
              <span className="text-white font-bold mb-2">Contact Info</span>
              <p>orientalcomputer@gmail.com</p>
              <p>Tel: +91 9425159663</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-600 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Oriental Computer Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="http://www.orientalcomputer.in" className="hover:text-gray-400">Official Website</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const App: React.FC = () => {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('oci-dark-mode');
    // Default to true unless explicitly saved as false
    return saved !== 'false';
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('oci-dark-mode', String(dark));
  }, [dark]);

  const toggle = () => setDark(prev => !prev);

  return (
    <DarkModeContext.Provider value={{ dark, toggle }}>
      <HashRouter>
        <ScrollToTop />
        <div className={`relative min-h-screen text-gray-800 dark:text-gray-200 font-sans overflow-x-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-300`}>
          {/* Liquid Blobs */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <div className="liquid-blob top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400 rounded-full animate-blob opacity-30"></div>
            <div className="liquid-blob top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-400 rounded-full animate-blob animation-delay-2000 opacity-30"></div>
            <div className="liquid-blob bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-indigo-300 rounded-full animate-blob animation-delay-4000 opacity-30"></div>
            <div className="liquid-blob top-[40%] right-[20%] w-[400px] h-[400px] bg-teal-300 rounded-full animate-blob animation-delay-1000 opacity-30"></div>
          </div>

          <Navbar />

          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/trending-labs" element={<TrendingLabsPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </HashRouter>
    </DarkModeContext.Provider>
  );
};

export default App;