
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contacto" className="bg-[#fef8fa] border-t border-primary/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                <span className="material-icons-round text-sm">volunteer_activism</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-slate-900">Las Mariposas</span>
            </div>
            <p className="text-slate-500 text-base leading-relaxed">
              Cuidando el futuro, un niño a la vez. Tu guardería de confianza en el corazón de la ciudad.
            </p>
            <div className="flex gap-4 pt-2">
              <button className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary shadow-sm hover:shadow-md transition-all">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg>
              </button>
              <button className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary shadow-sm hover:shadow-md transition-all">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.404 2.53c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"></path></svg>
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Enlaces Rápidos</h3>
            <ul className="space-y-4">
              {['Sobre Nosotros', 'Nuestros Maestros', 'Galería de Fotos', 'Preguntas Frecuentes'].map(link => (
                <li key={link}><a href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-sm text-slate-500 leading-relaxed">
                <span className="material-icons-round text-primary text-xl">location_on</span>
                <span>Calle de las Flores 123,<br />Colonia Primavera, Madrid</span>
              </li>
              <li className="flex items-center gap-4 text-sm text-slate-500 leading-relaxed">
                <span className="material-icons-round text-primary text-xl">phone</span>
                <span>+34 912 345 678</span>
              </li>
              <li className="flex items-center gap-4 text-sm text-slate-500 leading-relaxed">
                <span className="material-icons-round text-primary text-xl">email</span>
                <span>hola@lasmariposas.com</span>
              </li>
            </ul>
          </div>

          <div className="h-56 rounded-3xl overflow-hidden shadow-xl border-4 border-white transform rotate-2">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400"
              alt="Map placeholder"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
              <span className="material-icons-round text-primary text-5xl">location_on</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-semibold text-slate-400">© 2024 Las Mariposas Guardería. Todos los derechos reservados.</p>
          <div className="flex gap-8 text-xs font-bold text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-primary transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
