
import React from 'react';

const benefits = [
  { icon: 'security', title: 'Seguridad Garantizada', desc: 'Instalaciones monitoreadas y protocolos estrictos de seguridad e higiene para tu tranquilidad.', color: 'text-primary bg-primary/10' },
  { icon: 'psychology', title: 'Educación Infantil Creativa', desc: 'Metodologías modernas que fomentan la curiosidad natural y el desarrollo cognitivo.', color: 'text-blue-600 bg-sky-blue/20' },
  { icon: 'groups', title: 'Grupos Reducidos', desc: 'Atención personalizada asegurando que cada niño reciba el tiempo y dedicación que merece.', color: 'text-purple-600 bg-thistle/30' }
];

const WhyUs: React.FC = () => {
  return (
    <section id="nosotros" className="py-24 relative overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-pastel-petal/5 -skew-x-12 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-4xl overflow-hidden shadow-2xl border-8 border-white rounded-tr-[120px] rounded-bl-[120px]">
              <img 
                src="https://images.unsplash.com/photo-1544333323-53748283b91a?q=80&w=800" 
                alt="Maestra leyendo" 
                className="w-full h-full object-cover aspect-[4/5]"
              />
            </div>
            {/* Dots Pattern Overlay */}
            <div className="absolute -bottom-8 -left-8 w-40 h-40 opacity-10 pointer-events-none bg-[radial-gradient(#fb518f_2px,transparent_2px)] [background-size:16px_16px]"></div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">¿Por qué elegir <br/> Las Mariposas?</h2>
            <p className="text-slate-500 text-lg mb-10 leading-relaxed">
              Entendemos que dejar a tus hijos es una decisión importante. Por eso hemos creado un entorno que se siente como un segundo hogar.
            </p>

            <div className="space-y-10">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className={`flex-shrink-0 w-14 h-14 ${b.color} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                    <span className="material-icons-round text-3xl">{b.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1.5">{b.title}</h4>
                    <p className="text-slate-500 leading-relaxed text-sm lg:text-base">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
