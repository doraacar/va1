import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Company Name - Top Left */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <img
                src="/spring_logo.jpg"
                alt="V&A Detailing Logo"
                className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-full"
              />
              <h1 className="text-white text-sm sm:text-lg md:text-2xl font-bold tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
                V&A Detailing
              </h1>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center justify-center space-x-8 flex-1">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-gray-300 transition-colors duration-300 text-sm font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              About Us
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              Pricing
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              Contact Us
            </button>
          </div>

          {/* Phone Number and CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+11234567890" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              (123) 456-7890
            </a>
            <button onClick={() => scrollToSection('contact')} className="bg-white hover:bg-gray-800 text-black hover:text-white px-6 py-3 text-sm font-medium transition-all duration-300">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
            <div className="px-8 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="w-full text-left text-white hover:text-gray-300 transition-colors duration-300 text-base font-medium py-2">
                Home
              </button>
              <button onClick={() => scrollToSection('services')} className="w-full text-left text-gray-300 hover:text-white transition-colors duration-300 text-base font-medium py-2">
                Services
              </button>
              <button onClick={() => scrollToSection('about')} className="w-full text-left text-gray-300 hover:text-white transition-colors duration-300 text-base font-medium py-2">
                About Us
              </button>
              <button onClick={() => scrollToSection('pricing')} className="w-full text-left text-gray-300 hover:text-white transition-colors duration-300 text-base font-medium py-2">
                Pricing
              </button>
              <button onClick={() => scrollToSection('contact')} className="w-full text-left text-gray-300 hover:text-white transition-colors duration-300 text-base font-medium py-2">
                Contact Us
              </button>
              <div className="border-t border-white/10 pt-3 mt-3 space-y-3">
                <a href="tel:+11234567890" className="block text-gray-300 hover:text-white transition-colors duration-300 text-base font-medium py-2">
                  (123) 456-7890
                </a>
                <button onClick={() => scrollToSection('contact')} className="w-full bg-white hover:bg-gray-800 text-black hover:text-white px-6 py-3 text-base font-medium transition-all duration-300">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;