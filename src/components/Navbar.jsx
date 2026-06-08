import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';
import useDarkMode from '../hooks/useDarkMode';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [colorTheme, setTheme] = useDarkMode();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Studio', href: '#studio' },
    { name: 'Services', href: '#service' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className={`container mx-auto px-4 md:px-8 transition-all duration-300 ${scrolled ? 'max-w-6xl' : ''}`}>
        <div className={`flex justify-between items-center transition-all duration-300 ${scrolled ? 'glass px-6 py-3 rounded-full shadow-lg' : ''}`}>
          
          {/* Logo */}
          <a href="#home" className="text-xl md:text-2xl font-bold tracking-tight text-primary-dark dark:text-white flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-brand flex items-center justify-center">
              <span className="text-white text-sm">E</span>
            </div>
            Elementum
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-6 text-sm font-medium text-slate-600 dark:text-slate-300">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-primary-brand dark:hover:text-primary-brand transition-colors relative group py-2"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-brand transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setTheme(colorTheme)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {colorTheme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
            </button>
            <button className="bg-primary-dark dark:bg-white text-white dark:text-primary-dark px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary-brand dark:hover:bg-primary-brand dark:hover:text-white transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setTheme(colorTheme)}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300"
            >
              {colorTheme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-slate-800 dark:text-white focus:outline-none">
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-4 right-4 mt-2 glass rounded-2xl shadow-xl overflow-hidden md:hidden"
          >
            <ul className="flex flex-col p-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-base font-medium text-slate-800 dark:text-slate-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-4 border-t border-slate-200 dark:border-slate-700">
                <button className="w-full bg-primary-brand text-white px-5 py-3 rounded-xl text-base font-medium transition-colors">
                  Get Started
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
