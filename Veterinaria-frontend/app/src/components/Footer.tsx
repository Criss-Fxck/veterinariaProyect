import { Link } from 'react-router-dom';
import { PawPrint, MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-800 text-white">
      <div className="w-full px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <PawPrint className="w-8 h-8 text-[#6B8E9F] transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xl font-bold">PetCare</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Cuidamos de tus mascotas con amor y profesionalismo. Tu mejor amigo merece lo mejor.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#6B8E9F]">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-[#6B8E9F] mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                  Calle 123 #45-67, Medellín, Colombia
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="w-5 h-5 text-[#6B8E9F] flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                  +57 (604) 123-4567
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="w-5 h-5 text-[#6B8E9F] flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                  contacto@petcare.com
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Clock className="w-5 h-5 text-[#6B8E9F] flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                  Atención 24/7
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#6B8E9F]">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '/' },
                { label: 'Doctores', href: '/doctores' },
                { label: 'Citas', href: '/citas' },
                { label: 'Mascotas', href: '/mascotas' },
                { label: 'Sobre Nosotros', href: '/sobre-nosotros' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-400 text-sm hover:text-[#6B8E9F] transition-colors duration-300 inline-block relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#6B8E9F] transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#6B8E9F]">Horario</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Lunes - Viernes</span>
                <span className="text-white">24 horas</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado</span>
                <span className="text-white">24 horas</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-white">24 horas</span>
              </li>
              <li className="flex justify-between pt-2 border-t border-gray-700">
                <span className="text-[#6B8E9F] font-medium">Emergencias</span>
                <span className="text-white font-medium">24/7</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2024 PetCare Veterinaria. Todos los derechos reservados.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-[#6B8E9F] rounded-lg hover:bg-[#5a7a89] transition-all duration-300 group"
          >
            <span className="text-sm">Volver arriba</span>
            <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
