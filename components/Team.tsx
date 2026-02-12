
import React from 'react';

const members = [
  { name: 'Ana García', role: 'Directora Pedagógica', desc: '15 años de experiencia en educación infantil y método Montessori.', color: 'border-baby-pink', img: 'https://picsum.photos/300/300?random=11' },
  { name: 'Carlos Ruiz', role: 'Coordinador Ludoteca', desc: 'Especialista en desarrollo psicomotriz y juegos cooperativos.', color: 'border-sky-blue', img: 'https://picsum.photos/300/300?random=12' },
  { name: 'Elena Torres', role: 'Maestra de Apoyo', desc: 'Psicopedagoga enfocada en técnicas de estudio y refuerzo escolar.', color: 'border-thistle', img: 'https://picsum.photos/300/300?random=13' },
  { name: 'Sofía Méndez', role: 'Educadora Infantil', desc: 'Experta en estimulación temprana y cuidado de bebés.', color: 'border-baby-pink', img: 'https://picsum.photos/300/300?random=14' }
];

const Team: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold tracking-widest uppercase text-xs">Nuestro Equipo</span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-extrabold text-slate-900">Conoce a los Educadores</h2>
          <p className="mt-4 text-slate-500 text-lg">Profesionales apasionados, certificados y dedicados al crecimiento feliz de tus hijos.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {members.map((m, i) => (
            <div key={i} className="text-center group">
              <div className={`relative w-44 h-44 mx-auto mb-6 rounded-full overflow-hidden shadow-2xl border-4 ${m.color}/50 group-hover:${m.color} transition-all duration-500 p-1 bg-white`}>
                <img src={m.img} alt={m.name} className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">{m.name}</h3>
              <p className={`font-bold text-sm mb-3 ${m.color.replace('border-', 'text-')}`}>{m.role}</p>
              <p className="text-slate-500 text-sm px-4 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
