
import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-4xl lg:rounded-5xl bg-gradient-to-br from-primary to-purple-600 p-12 md:p-20 text-center text-white shadow-2xl shadow-primary/30">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-[1.1]">¿Listo para formar parte <br className="hidden md:block"/> de nuestra familia?</h2>
            <p className="text-white/90 text-xl mb-10 max-w-2xl mx-auto font-medium">
              Las inscripciones para el nuevo ciclo están abiertas. Ven a conocer nuestras instalaciones y enamórate de Las Mariposas.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <button className="px-10 py-4 bg-white text-primary font-extrabold rounded-full shadow-lg hover:shadow-xl hover:bg-slate-50 transition-all transform hover:-translate-y-1">
                Contactar Ahora
              </button>
              <button className="px-10 py-4 bg-primary-dark/30 border border-white/40 text-white font-extrabold rounded-full hover:bg-primary-dark/40 transition-all backdrop-blur-sm">
                Descargar Folleto
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
