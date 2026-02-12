
import React from 'react';

const reviews = [
  { text: "Increíble el cambio en mi hijo. Se nota el cariño con el que le tratan. ¡Recomendado 100%!", name: "María Fernández", role: "Madre de Leo (3 años)", rating: 5, img: 'https://picsum.photos/100/100?random=21' },
  { text: "Las instalaciones son preciosas y muy seguras. Mi hija adora ir a la ludoteca por las tardes.", name: "Javier López", role: "Padre de Sara (5 años)", rating: 5, img: 'https://picsum.photos/100/100?random=22' },
  { text: "El apoyo escolar ha sido clave para mejorar las notas de mi hijo mayor. Profesores muy dedicados.", name: "Lucía Ramírez", role: "Madre de Hugo (8 años)", rating: 4, img: 'https://picsum.photos/100/100?random=23' },
  { text: "Me da mucha paz saber que comen comida casera y saludable. Un gran equipo humano.", name: "Miguel Ángel", role: "Padre de gemelos (2 años)", rating: 5, img: 'https://picsum.photos/100/100?random=24' }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-sky-blue/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Lo que dicen los padres</h2>
          <p className="text-slate-500 text-lg">Sus experiencias son nuestra mejor carta de presentación.</p>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-12 no-scrollbar snap-x cursor-grab active:cursor-grabbing">
          {reviews.map((r, i) => (
            <div 
              key={i} 
              className="min-w-[320px] md:min-w-[400px] snap-center bg-white p-10 rounded-3xl shadow-xl border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-0.5 text-yellow-400 mb-6">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <span key={si} className="material-icons-round text-lg">
                      {si < r.rating ? 'star' : 'star_outline'}
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 italic text-lg leading-relaxed mb-8">"{r.text}"</p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-50 pt-6">
                <img src={r.img} alt={r.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" />
                <div>
                  <p className="font-extrabold text-slate-900 text-sm leading-tight">{r.name}</p>
                  <p className="text-xs text-slate-400 font-medium">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
