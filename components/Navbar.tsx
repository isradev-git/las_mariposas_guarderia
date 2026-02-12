
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-primary/10 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              <span className="material-icons-round">volunteer_activism</span>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">Las Mariposas</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {['Inicio', 'Servicios', 'Instalaciones', 'Nosotros'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#contacto"
              className="ml-4 px-6 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-full transition-all shadow-lg shadow-primary/30 transform hover:-translate-y-0.5"
            >
              Inscripciones
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-600 hover:text-primary focus:outline-none"
            >
              <span className="material-icons-round text-3xl">{isMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 absolute w-full left-0 p-4 space-y-4 shadow-xl">
          {['Inicio', 'Servicios', 'Instalaciones', 'Nosotros'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {item}
            </a>
          ))}
          <a 
            href="#contacto"
            onClick={() => setIsMenuOpen(false)}
            className="block w-full text-center px-4 py-3 bg-primary text-white font-bold rounded-full"
          >
            Inscripciones
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
