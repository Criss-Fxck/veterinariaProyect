import { useEffect } from 'react';
import { GraduationCap, Code, Users, Heart, Target, Lightbulb } from 'lucide-react';

const equipo = [
  {
    nombre: 'Christian Zapata',
    rol: 'Fundador',
    descripcion: 'Visionario del proyecto, encargado de liderar el desarrollo y la estrategia de PetCare.',
    icon: Target,
  },
  {
    nombre: 'Matías Aguirre',
    rol: 'Administrador',
    descripcion: 'Responsable de la gestión operativa y administrativa de la plataforma veterinaria.',
    icon: Users,
  },
  {
    nombre: 'Angy',
    rol: 'Supervisora',
    descripcion: 'Encargada de supervisar la calidad del servicio y la experiencia del usuario.',
    icon: Lightbulb,
  },
  {
    nombre: 'Angeles Nazareth',
    rol: 'Administradora',
    descripcion: 'Gestiona los recursos y coordina el equipo de desarrollo de PetCare.',
    icon: Code,
  },
];

const valores = [
  {
    icon: Heart,
    titulo: 'Pasión por los Animales',
    descripcion: 'Amamos a los animales y nos dedicamos a su bienestar con todo nuestro corazón.',
  },
  {
    icon: GraduationCap,
    titulo: 'Excelencia Académica',
    descripcion: 'Aplicamos los conocimientos de nuestra formación en Ingeniería de Software.',
  },
  {
    icon: Target,
    titulo: 'Compromiso',
    descripcion: 'Nos comprometemos a ofrecer la mejor experiencia para veterinarios y dueños de mascotas.',
  },
];

export default function SobreNosotros() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white pt-24 pb-12">
      <div className="w-full px-6 lg:px-12">
        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6B8E9F]/10 rounded-full mb-6 reveal-on-scroll opacity-0">
              <GraduationCap className="w-4 h-4 text-[#6B8E9F]" />
              <span className="text-sm text-[#6B8E9F] font-medium">Proyecto Académico</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 reveal-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
              Sobre <span className="text-[#6B8E9F]">Nosotros</span>
            </h1>

            <div className="prose prose-lg max-w-3xl mx-auto reveal-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
              <p className="text-gray-600 leading-relaxed text-justify">
                Somos un equipo de cuatro estudiantes apasionados por la tecnología y el bienestar animal, 
                actualmente cursando el tercer semestre de Ingeniería de Software en la Institución Universitaria 
                Pascual Bravo de Medellín, Colombia. PetCare nació como un proyecto académico con el objetivo 
                de aplicar nuestros conocimientos en desarrollo de software para crear una solución real que 
                beneficie a las veterinarias y a los dueños de mascotas.
              </p>
              <p className="text-gray-600 leading-relaxed text-justify mt-4">
                Nuestra plataforma está diseñada para facilitar la gestión de citas, el registro de mascotas 
                y la administración de doctores veterinarios, todo en un solo lugar. Creemos firmemente que 
                la tecnología puede mejorar significativamente la atención veterinaria y la experiencia de 
                los clientes, y estamos comprometidos a seguir innovando en este campo.
              </p>
              <p className="text-gray-600 leading-relaxed text-justify mt-4">
                Este proyecto representa no solo una oportunidad de aprendizaje, sino también nuestra 
                contribución al bienestar animal. Agradecemos a nuestra institución y profesores por el 
                apoyo en este emocionante viaje de desarrollo profesional.
              </p>
            </div>
          </div>
        </section>

        {/* Equipo Section */}
        <section className="py-16 bg-gray-50 -mx-6 lg:-mx-12 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 reveal-on-scroll opacity-0">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Nuestro Equipo
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Conoce a las personas detrás de PetCare, un equipo dedicado y apasionado.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {equipo.map((miembro, index) => (
                <div
                  key={miembro.nombre}
                  className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 reveal-on-scroll opacity-0"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 bg-[#6B8E9F]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#6B8E9F] transition-colors duration-300">
                    <miembro.icon className="w-8 h-8 text-[#6B8E9F] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1 group-hover:text-[#6B8E9F] transition-colors duration-300">
                    {miembro.nombre}
                  </h3>
                  <p className="text-[#6B8E9F] font-medium text-sm mb-4">{miembro.rol}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{miembro.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Valores Section */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 reveal-on-scroll opacity-0">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Nuestros Valores
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Los principios que guían nuestro trabajo y compromiso.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {valores.map((valor, index) => (
                <div
                  key={valor.titulo}
                  className="text-center p-8 reveal-on-scroll opacity-0"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 bg-[#6B8E9F]/10 rounded-full flex items-center justify-center mx-auto mb-6 hover:bg-[#6B8E9F] transition-colors duration-300 group">
                    <valor.icon className="w-8 h-8 text-[#6B8E9F] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{valor.titulo}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{valor.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info Institucional */}
        <section className="py-16 bg-[#6B8E9F]">
          <div className="max-w-4xl mx-auto text-center">
            <div className="reveal-on-scroll opacity-0">
              <GraduationCap className="w-16 h-16 text-white mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Institución Universitaria Pascual Bravo
              </h2>
              <p className="text-white/80 text-lg mb-4">
                Carrera de Ingeniería de Software
              </p>
              <p className="text-white/60">
                Tercer Semestre - 2024
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
