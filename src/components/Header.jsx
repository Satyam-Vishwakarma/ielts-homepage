import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';

export default function Header({ className }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#features', label: 'Why Us' },
    { href: '#courses', label: 'Courses' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`bg-white shadow-md sticky top-0 z-50 ${className || ''}`}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-2 animate-fade-in">
          <BookOpen className="w-8 h-8 text-blue-600 animate-pulse" />
          <span className="text-2xl font-bold text-gray-900 animate-fade-in-right">Global IELTS</span>
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link, index) => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-gray-600 hover:text-blue-600 transition duration-300 font-medium animate-fade-in hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-sm hover-lift hover-glow animate-fade-in animation-delay-400"
          >
            Enroll Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden animate-fade-in">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="hover-scale transition duration-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>
      
      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white pb-4 animate-slide-in-down">
          <div className="flex flex-col items-center space-y-4">
            {navLinks.map((link, index) => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)} 
                className="text-gray-600 hover:text-blue-600 transition duration-300 font-medium animate-fade-in hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {link.label}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setIsMenuOpen(false)} 
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-sm hover-lift hover-glow animate-fade-in animation-delay-400"
            >
              Enroll Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
