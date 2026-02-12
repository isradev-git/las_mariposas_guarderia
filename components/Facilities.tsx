
import React from 'react';

const Facilities: React.FC = () => {
  const items = [
    { title: 'Aulas Luminosas', img: 'https://images.unsplash.com/photo-1544333323-53748283b91a?q=80&w=800', span: 'row-span-2' },
    { title: 'Zona de Juegos Exterior', img: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600', span: 'col-span-1' },
    { title: 'Rincón de Lectura', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600', span: 'col-span-1' },
    { title: 'Comedor Saludable', img: 'https://images.unsplash.com/photo-1562547124-766738936315?q=80&w=1000', span: 'md:col-span-2' }
  ];

  return (
    <section id="instalaciones" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4">Nuestras Instalaciones</h2>
          <p className="text-slate-500 text-lg">
            Espacios diseñados para inspirar, seguros y adaptados a las necesidades de los más pequeños.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[220px]">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className={`group relative rounded-3xl overflow-hidden shadow-lg border-4 border-white ${item.span}`}
            >
              <img 
                src={item.img} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end p-8">
                <span className="text-white font-bold text-xl drop-shadow-sm">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
