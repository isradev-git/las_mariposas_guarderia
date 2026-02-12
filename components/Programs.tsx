
import React from 'react';

const programs = [
  {
    title: 'Guardería',
    age: '0 - 4 años',
    description: 'Un entorno seguro y estimulante donde los más pequeños comienzan a descubrir el mundo con amor.',
    color: 'bg-baby-pink',
    icon: 'crib',
    features: ['Estimulación temprana', 'Nutrición balanceada', 'Siestas supervisadas']
  },
  {
    title: 'Ludoteca',
    age: 'Todas las edades',
    description: 'El juego es la herramienta principal de aprendizaje. Fomentamos la creatividad y la socialización.',
    color: 'bg-sky-blue',
    icon: 'toys',
    features: ['Arte y manualidades', 'Juegos cooperativos', 'Talleres de música'],
    highlight: true
  },
  {
    title: 'Apoyo Escolar',
    age: '5 - 10 años',
    description: 'Refuerzo académico en un ambiente relajado para que los niños ganen confianza y mejoren.',
    color: 'bg-thistle',
    icon: 'school',
    features: ['Ayuda con tareas', 'Técnicas de estudio', 'Idiomas (Inglés)']
  }
];

const Programs: React.FC = () => {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-xs">Nuestros Programas</span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-extrabold text-slate-900">Diseñados para cada etapa</h2>
          <p className="mt-4 text-slate-500 text-lg">
            Desde los primeros pasos hasta el apoyo escolar, tenemos un espacio pensado para el desarrollo integral de tu hijo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {programs.map((prog, idx) => (
            <div 
              key={idx}
              className={`group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${prog.highlight ? 'md:scale-105 z-10' : ''}`}
            >
              <div className={`absolute top-0 inset-x-0 h-2 ${prog.color} rounded-t-3xl`}></div>
              
              <div className={`w-16 h-16 ${prog.color}/20 rounded-2xl flex items-center justify-center text-slate-700 mb-6 group-hover:scale-110 transition-transform`}>
                <span className={`material-icons-round text-3xl ${idx === 0 ? 'text-primary' : idx === 1 ? 'text-blue-600' : 'text-purple-600'}`}>
                  {prog.icon}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">{prog.title}</h3>
              <div className={`inline-block px-3 py-1 ${prog.color}/20 text-slate-700 rounded-full text-xs font-bold mb-5`}>
                {prog.age}
              </div>
              
              <p className="text-slate-500 mb-8 leading-relaxed">
                {prog.description}
              </p>

              <ul className="space-y-3 mb-4">
                {prog.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                    <span className={`material-icons-round text-lg ${prog.color.replace('bg-', 'text-')}`}>check_circle</span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
