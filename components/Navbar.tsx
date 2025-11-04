import React, { useState } from 'react';
import { navLinks } from '../constants';
import type { NavLink } from '../types';

const NavLinks: React.FC<{ links: NavLink[]; className?: string }> = ({ links, className }) => (
  <ul className={className}>
    {links.map((link) => (
      <li key={link.label}>
        <a
          href={link.href}
          className={`px-3 py-2 rounded-md text-sm transition-colors duration-300 ${
            link.active
              ? 'font-bold text-teal-600 bg-teal-50'
              : 'font-medium text-gray-700 hover:text-teal-600 hover:bg-gray-100'
          }`}
        >
          {link.label}
        </a>
      </li>
    ))}
  </ul>
);

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-md fixed w-full z-40" style={{ height: '60px' }}>
      <nav className={`container mx-auto px-4 h-full flex items-center ${navLinks.length > 0 ? 'justify-between' : 'justify-center'}`}>
        <div className="flex items-center">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <span className="text-xl font-semibold text-gray-800 whitespace-nowrap">GEER ENSAH</span>
          </div>
        </div>
        
        {navLinks.length > 0 && (
            <>
                <div className="hidden md:flex">
                    <NavLinks links={navLinks} className="flex items-center space-x-2" />
                </div>

                <div className="md:hidden">
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                    className="text-gray-800 focus:outline-none p-2 rounded-md hover:bg-gray-100"
                >
                    <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
                </button>
                </div>
            </>
        )}
      </nav>
      
      {/* Mobile Menu */}
      {navLinks.length > 0 && (
          <div
            className={`fixed inset-0 bg-white z-50 transform ${
              isMenuOpen ? 'translate-x-0' : 'translate-x-full'
            } transition-transform duration-300 ease-in-out md:hidden`}
          >
            <div className="flex justify-end p-4 h-[60px] border-b">
                <button
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close menu"
                    className="text-gray-800 focus:outline-none p-2 rounded-md hover:bg-gray-100"
                    >
                    <i className="fas fa-times text-2xl"></i>
                </button>
            </div>
            <NavLinks links={navLinks} className="flex flex-col items-center space-y-6 p-8" />
          </div>
      )}
    </header>
  );
};

export default Navbar;
