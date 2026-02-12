
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-10 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-pastel-petal rounded-full opacity-30 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-sky-blue rounded-full opacity-30 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-icy-blue/40 text-primary-dark font-bold text-sm mb-6 border border-icy-blue/60">
              <span className="material-icons-round text-sm">verified</span>
              Matrículas abiertas 2024
            </div>

            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Creciendo Juntos en un <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">
                Entorno Seguro
              </span>
            </h1>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Guardería y Ludoteca Las Mariposas ofrece un espacio lleno de amor, creatividad y aprendizaje para niños de 0 a 10 años. Tu tranquilidad es nuestra prioridad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contacto" className="px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-full shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                <span className="material-icons-round">edit_calendar</span>
                Agendar Visita
              </a>
              <a href="#servicios" className="px-8 py-4 bg-white border-2 border-slate-100 hover:border-primary/20 text-slate-700 font-bold rounded-full transition-all flex items-center justify-center gap-2 hover:shadow-lg">
                <span className="material-icons-round text-primary">child_care</span>
                Ver Servicios
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 border-t border-slate-100 pt-8">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/100/100?random=${i}`}
                    alt="Parent"
                    className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  />
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                  +200
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500 leading-tight">
                Familias confían <br /> en nosotros
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-10">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] transform -rotate-3 hover:rotate-0 transition-transform duration-500 border-8 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1502086223501-7ea24ee8f4f3?q=80&w=600"
                    alt="Niños jugando"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-50 flex items-center gap-3 transform -rotate-1">
                  <div className="w-10 h-10 bg-baby-pink/30 rounded-full flex items-center justify-center text-primary">
                    <span className="material-icons-round">favorite</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Cuidado con Amor</p>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Personal certificado</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-sky-blue/20 p-5 rounded-2xl border border-sky-blue/30 backdrop-blur-sm shadow-sm rotate-2">
                  <p className="text-sm font-medium text-slate-700 italic">"El mejor lugar para mis hijos. ¡Les encanta venir cada día!"</p>
                  <div className="mt-3 flex items-center gap-0.5 text-primary">
                    {[1, 2, 3, 4, 5].map(s => <span key={s} className="material-icons-round text-sm">star</span>)}
                  </div>
                </div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] transform rotate-3 hover:rotate-0 transition-transform duration-500 border-8 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600"
                    alt="Niño dibujando"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
