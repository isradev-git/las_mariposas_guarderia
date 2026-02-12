
import React from 'react';

const methods = [
  { icon: 'auto_awesome', title: 'Aprendizaje Activo', desc: 'Los niños aprenden haciendo, explorando y experimentando con su entorno.', color: 'bg-baby-pink/10 text-primary' },
  { icon: 'emoji_nature', title: 'Autonomía Montessori', desc: 'Fomentamos la independencia y la confianza en sí mismos desde temprana edad.', color: 'bg-sky-blue/10 text-blue-500' },
  { icon: 'psychology', title: 'Inteligencia Emocional', desc: 'Ayudamos a identificar y gestionar emociones para un desarrollo saludable.', color: 'bg-thistle/10 text-purple-500' },
  { icon: 'groups', title: 'Socialización', desc: 'El respeto, la empatía y la colaboración son pilares de nuestra convivencia.', color: 'bg-green-50 text-green-500' }
];

const Methodology: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-xs">Nuestro Enfoque</span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-extrabold text-slate-900">Metodología Educativa</h2>
          <p className="mt-4 text-slate-500 text-lg leading-relaxed">
            Combinamos lo mejor del método Montessori con el aprendizaje basado en el juego para fomentar la autonomía y la felicidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {methods.map((m, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-md transition-all border border-slate-100 group">
              <div className={`w-14 h-14 mx-auto ${m.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <span className="material-icons-round text-2xl">{m.icon}</span>
              </div>
              <h3 className="font-bold text-lg mb-3 text-slate-900">{m.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;
