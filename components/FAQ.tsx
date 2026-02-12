
import React, { useState } from 'react';

const faqs = [
  { 
    q: '¿Cuál es el proceso de inscripción?', 
    a: 'El proceso es sencillo. Primero, te invitamos a agendar una visita para conocer las instalaciones. Si te gusta, completas un formulario de preinscripción y reservas la plaza con el pago de la matrícula.' 
  },
  { 
    q: '¿Ofrecen servicio de comedor?', 
    a: 'Sí, contamos con cocina propia y menús elaborados por nutricionistas, adaptados a todas las edades y necesidades dietéticas especiales (alergias, intolerancias, etc.).' 
  },
  { 
    q: '¿Qué medidas de seguridad tienen?', 
    a: 'Disponemos de cámaras de seguridad en accesos y zonas comunes, control de entrada mediante tarjeta, protecciones en puertas y esquinas, y todo nuestro personal está certificado en primeros auxilios.' 
  }
];

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm transition-all hover:shadow-md">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-6 md:p-8 flex items-center justify-between group"
      >
        <span className="font-bold text-slate-900 text-lg pr-4">{q}</span>
        <span className={`material-icons-round text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          expand_more
        </span>
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="p-8 pt-0 text-slate-500 leading-relaxed border-t border-slate-50">
          {a}
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Preguntas Frecuentes</h2>
          <p className="text-slate-500 text-lg">Resolvemos tus dudas principales sobre el funcionamiento del centro.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
