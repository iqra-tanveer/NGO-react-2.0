import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import logo from '../../../assets/img/logo.png';

const Navbar = () => {
  const [navShadow, setNavShadow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setNavShadow(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Students', path: '/students' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-stone-200 transition-all duration-300 ${navShadow ? 'shadow-lg' : ''}`}>
      <div className="max-w-6xl mx-auto px-5 h-[70px] flex items-center justify-between">
        
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Shajar Logo" className="w-11 h-11 object-contain" />
          <div className="leading-tight">
            <span className="block text-lg font-black text-forest-dark tracking-wide">SHAJAR</span>
            <span className="block text-[0.6rem] font-bold tracking-widest uppercase text-amber">Hope Alliance</span>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                to={link.path} 
                className={`nav-link text-sm font-semibold transition-colors ${isActive(link.path) ? 'active text-forest-dark' : 'text-gray-600 hover:text-forest-dark'}`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button 
            id="themeToggle" 
            onClick={toggleTheme} 
            className="p-2 rounded-lg hover:bg-forest/10 transition-colors text-xl"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <Link to="/signup" className="text-sm font-bold border-2 border-forest text-forest px-5 py-2 rounded-lg hover:bg-forest hover:text-white transition-all duration-200">Sign Up</Link>
          <Link to="/signin" className="text-sm font-bold bg-forest text-white px-5 py-2 rounded-lg shadow-md hover:bg-forest-dark transition-all duration-200">Sign In</Link>
        </div>

        <button 
          className={`burger md:hidden flex flex-col gap-[5px] p-1 ${menuOpen ? 'open' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <span className="w-6 h-[2px] bg-forest-dark rounded"></span>
          <span className="w-6 h-[2px] bg-forest-dark rounded"></span>
          <span className="w-6 h-[2px] bg-forest-dark rounded"></span>
        </button>
      </div>

      <div className={`${menuOpen ? 'flex' : 'hidden'} md:hidden bg-cream border-t border-stone-200 px-5 py-4 flex-col gap-3 transition-all duration-300`}>
        {navLinks.map((link) => (
          <Link 
            key={link.name}
            to={link.path} 
            className={`text-sm font-semibold border-b border-stone-200 pb-2 ${isActive(link.path) ? 'text-forest-dark' : 'text-gray-600'}`}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <Link to="/signup" className="text-sm font-bold border-2 border-forest text-forest text-center py-2.5 rounded-lg mt-1" onClick={() => setMenuOpen(false)}>Sign Up</Link>
        <Link to="/signin" className="text-sm font-bold bg-forest text-white text-center py-2.5 rounded-lg" onClick={() => setMenuOpen(false)}>Sign In</Link>
        <button onClick={toggleTheme} className="text-sm font-bold py-2.5 text-center">
          Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
