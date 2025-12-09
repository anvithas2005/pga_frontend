import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isToolsDropdownOpen, setIsToolsDropdownOpen] = useState<boolean>(false);
  const [isBlogDropdownOpen, setIsBlogDropdownOpen] = useState<boolean>(false);
  const blogDropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isLoginPage = location.pathname === '/login';
  const isHomePage = location.pathname === '/';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (blogDropdownRef.current && !blogDropdownRef.current.contains(event.target as Node)) {
        setIsBlogDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section: string) => {
    setIsMobileMenuOpen(false);
    
    // Special handling for blog section on home page
    if (section === 'blog' && isHomePage) {
      const element = document.getElementById('blog');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (isHomePage) {
      // If on home page, scroll to section
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      // If on another page, navigate to home with hash
      if (section === 'home') {
        navigate('/');
      } else {
        navigate(`/#${section}`);
      }
    }
  };

  // Don't show navigation on login page
  if (isLoginPage) {
    return null;
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled || !isHomePage
            ? 'bg-[#0d1b2a]/95 backdrop-blur-sm border-b border-[#d4af37]/20 shadow-xl shadow-black/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/pygenicarc_logo.jpeg"
                alt="Pygenicarc Logo"
                className="h-10 w-10 rounded-full border-2 border-[#d4af37] group-hover:scale-110 transition-transform"
              />
              <span className="text-xl font-serif font-bold text-white">PyGenicArc</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => handleNavClick('home')}
                className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                About
              </button>
              <button
                onClick={() => handleNavClick('services')}
                className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Services
              </button>
              <div 
                className="relative z-[110]"
                onMouseEnter={() => setIsToolsDropdownOpen(true)}
                onMouseLeave={() => setIsToolsDropdownOpen(false)}
              >
                <button className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium flex items-center gap-1">
                  Tools
                  <ChevronDown className={`w-4 h-4 transition-transform ${isToolsDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isToolsDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-[#0d1b2a] border-2 border-[#d4af37]/40 rounded-lg shadow-2xl py-2 z-[110]">
                    <Link
                      to="/ai-suite"
                      className="block px-4 py-2.5 text-white hover:text-[#d4af37] hover:bg-[#d4af37]/20 transition-colors font-serif"
                      onClick={() => setIsToolsDropdownOpen(false)}
                    >
                      AI Integrity Suite
                    </Link>
                    <Link
                      to="/lms"
                      className="block px-4 py-2.5 text-white hover:text-[#d4af37] hover:bg-[#d4af37]/20 transition-colors font-serif"
                      onClick={() => setIsToolsDropdownOpen(false)}
                    >
                      LMS
                    </Link>
                    <Link
                      to="/nba"
                      className="block px-4 py-2.5 text-white hover:text-[#d4af37] hover:bg-[#d4af37]/20 transition-colors font-serif"
                      onClick={() => setIsToolsDropdownOpen(false)}
                    >
                      NBA Accreditation
                    </Link>
                    <Link
                      to="/dsa"
                      className="block px-4 py-2.5 text-white hover:text-[#d4af37] hover:bg-[#d4af37]/20 transition-colors font-serif"
                      onClick={() => setIsToolsDropdownOpen(false)}
                    >
                      DSA
                    </Link>
                    <Link
                      to="/elearning"
                      className="block px-4 py-2.5 text-white hover:text-[#d4af37] hover:bg-[#d4af37]/20 transition-colors font-serif"
                      onClick={() => setIsToolsDropdownOpen(false)}
                    >
                      E-Learning
                    </Link>
                  </div>
                )}
              </div>
              <div 
                className="relative z-[110] flex items-center"
                onMouseEnter={() => setIsBlogDropdownOpen(true)}
                onMouseLeave={() => setIsBlogDropdownOpen(false)}
              >
                <div className="relative" ref={blogDropdownRef}>
                  <Link
                    to="/#blog"
                    onClick={(e) => {
                      if (location.pathname === '/') {
                        e.preventDefault();
                        const element = document.getElementById('blog');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                      setIsMobileMenuOpen(false);
                    }}
                    className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                  >
                    Blogs
                  </Link>
                </div>
              </div>
              <button
                onClick={() => handleNavClick('pricing')}
                className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Pricing
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Contact Us
              </button>
              <Link
                to="/login"
                className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Login
              </Link>
              <button
                onClick={() => handleNavClick('request-demo')}
                className="px-6 py-2.5 bg-[#d4af37] text-[#0d1b2a] font-semibold rounded-lg hover:bg-[#c49d2e] transition-all duration-300 shadow-md"
              >
                Request Demo
              </button>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0d1b2a]/95 backdrop-blur-lg border-t border-[#d4af37]/20">
            <div className="px-6 py-4 space-y-4">
              <button
                onClick={() => handleNavClick('home')}
                className="block w-full text-left text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className="block w-full text-left text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                About
              </button>
              <button
                onClick={() => handleNavClick('services')}
                className="block w-full text-left text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Services
              </button>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Link
                    to="/blog"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsBlogDropdownOpen(false);
                    }}
                    className="text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
                  >
                    Blog
                  </Link>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsBlogDropdownOpen(!isBlogDropdownOpen);
                    }}
                    className="text-white/70 hover:text-[#d4af37] p-1"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${isBlogDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                {isBlogDropdownOpen && (
                  <div className="pl-4 space-y-2 mt-2">
                    <Link
                      to="/news"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsBlogDropdownOpen(false);
                      }}
                      className="w-full text-left text-white/70 hover:text-[#d4af37] transition-colors font-serif text-sm py-1.5"
                    >
                      News
                    </Link>
                    <Link
                      to="/articles"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsBlogDropdownOpen(false);
                      }}
                      className="w-full text-left text-white/70 hover:text-[#d4af37] transition-colors font-serif text-sm py-1.5"
                    >
                      Articles
                    </Link>
                  </div>
                )}
              </div>
              <button
                onClick={() => handleNavClick('pricing')}
                className="block w-full text-left text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Pricing
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="block w-full text-left text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
              >
                Contact Us
              </button>
              <Link
                to="/login"
                className="block text-white/85 hover:text-[#d4af37] transition-colors font-serif font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
              <button
                onClick={() => handleNavClick('request-demo')}
                className="block w-full px-6 py-2.5 bg-[#d4af37] text-[#0d1b2a] font-semibold rounded-lg hover:bg-[#c49d2e] transition-all text-center"
              >
                Request Demo
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navigation;