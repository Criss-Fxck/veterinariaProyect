import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Syringe,
  Heart,
  Scissors,
  Pill,
  Ambulance,
  Star,
  Quote,
  ChevronRight,
  Dog,
  Cat,
  Bird,
  Rabbit,
} from 'lucide-react';

// Servicios
const servicios = [
  {
    icon: Stethoscope,
    title: 'Consulta General',
    description: 'Exámenes completos de salud para tu mascota con los mejores profesionales.',
  },
  {
    icon: Syringe,
    title: 'Vacunación',
    description: 'Todas las vacunas necesarias para proteger a tu mascota de enfermedades.',
  },
  {
    icon: Scissors,
    title: 'Peluquería',
    description: 'Servicios de grooming y estética para que tu mascota luzca increíble.',
  },
  {
    icon: Pill,
    title: 'Farmacia',
    description: 'Medicamentos y productos veterinarios de alta calidad.',
  },
  {
    icon: Heart,
    title: 'Cirugía',
    description: 'Procedimientos quirúrgicos con tecnología de punta y expertos cirujanos.',
  },
  {
    icon: Ambulance,
    title: 'Urgencias 24/7',
    description: 'Atención de emergencias las 24 horas del día, todos los días.',
  },
];

// Vacunas comunes
const vacunas = [
  { mascota: 'Perros', vacunas: ['Parvovirus', 'Moquillo', 'Hepatitis', 'Rabia', 'Leptospirosis'] },
  { mascota: 'Gatos', vacunas: ['Triple Felina', 'Rabia', 'Leucemia', 'Peritonitis'] },
  { mascota: 'Aves', vacunas: ['Newcastle', 'Bronquitis', 'Encefalomielitis'] },
];

// Reseñas
const resenas = [
  {
    nombre: 'María González',
    mascota: 'Dueña de Max (Labrador)',
    texto: 'Excelente atención, el equipo de PetCare salvó la vida de mi perro. Eternamente agradecida.',
    estrellas: 5,
  },
  {
    nombre: 'Carlos Rodríguez',
    mascota: 'Dueño de Luna (Gata)',
    texto: 'Los doctores son muy profesionales y cariñosos con las mascotas. Altamente recomendado.',
    estrellas: 5,
  },
  {
    nombre: 'Ana Martínez',
    mascota: 'Dueña de Rocky (Bulldog)',
    texto: 'La mejor veterinaria de la ciudad. Siempre disponibles y con precios justos.',
    estrellas: 5,
  },
  {
    nombre: 'Pedro Sánchez',
    mascota: 'Dueño de Kiki (Loro)',
    texto: 'Atención especializada para aves exóticas. Muy contento con el servicio.',
    estrellas: 4,
  },
];

// Tips de cuidado
const tips = [
  {
    icon: Dog,
    title: 'Cuidado de Perros',
    tip: 'Paseos diarios de al menos 30 minutos y hidratación constante.',
  },
  {
    icon: Cat,
    title: 'Cuidado de Gatos',
    tip: 'Arena limpia diariamente y rascador para mantener sus uñas.',
  },
  {
    icon: Bird,
    title: 'Cuidado de Aves',
    tip: 'Jaula espaciosa y limpia, evita corrientes de aire directas.',
  },
  {
    icon: Rabbit,
    title: 'Cuidado de Roedores',
    tip: 'Dieta rica en heno fresco y verduras, evita alimentos azucarados.',
  },
];

export default function Main() {
  const heroRef = useRef<HTMLDivElement>(null);
  const serviciosRef = useRef<HTMLDivElement>(null);
  const resenasRef = useRef<HTMLDivElement>(null);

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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#6B8E9F]/10" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#6B8E9F]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#6B8E9F]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating Paws */}
        <div className="absolute top-1/4 left-1/4 opacity-10 animate-bounce" style={{ animationDuration: '3s' }}>
          <Dog className="w-16 h-16 text-[#6B8E9F]" />
        </div>
        <div className="absolute bottom-1/3 right-1/4 opacity-10 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
          <Cat className="w-12 h-12 text-[#6B8E9F]" />
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12 py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6B8E9F]/10 rounded-full mb-6 reveal-on-scroll opacity-0">
              <Heart className="w-4 h-4 text-[#6B8E9F]" />
              <span className="text-sm text-[#6B8E9F] font-medium">Cuidamos de tus mascotas</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 reveal-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
              PetCare
              <span className="block text-[#6B8E9F]">Veterinaria</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto reveal-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
              Tu mascota merece el mejor cuidado. Ofrecemos servicios veterinarios de calidad 
              con un equipo de profesionales dedicados 24/7.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center reveal-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/citas"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#6B8E9F] text-white rounded-full font-medium hover:bg-[#5a7a89] transition-all duration-300 hover:scale-105 hover:shadow-lg group"
              >
                Agendar Cita
                <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/sobre-nosotros"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:border-[#6B8E9F] hover:text-[#6B8E9F] transition-all duration-300"
              >
                Conócenos
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-gray-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section ref={serviciosRef} className="py-20 bg-gray-50">
        <div className="w-full px-6 lg:px-12">
          <div className="text-center mb-16 reveal-on-scroll opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ofrecemos una amplia gama de servicios veterinarios para el cuidado integral de tu mascota.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicios.map((servicio, index) => (
              <div
                key={servicio.title}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 reveal-on-scroll opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-[#6B8E9F]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#6B8E9F] transition-colors duration-300">
                  <servicio.icon className="w-7 h-7 text-[#6B8E9F] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-[#6B8E9F] transition-colors duration-300">
                  {servicio.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {servicio.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vacunas Section */}
      <section className="py-20 bg-white">
        <div className="w-full px-6 lg:px-12">
          <div className="text-center mb-16 reveal-on-scroll opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Vacunas Esenciales
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Mantén a tu mascota protegida con nuestro programa completo de vacunación.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {vacunas.map((item, index) => (
              <div
                key={item.mascota}
                className="bg-gray-50 p-8 rounded-2xl reveal-on-scroll opacity-0 hover:bg-[#6B8E9F]/5 transition-colors duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Syringe className="w-5 h-5 text-[#6B8E9F]" />
                  {item.mascota}
                </h3>
                <ul className="space-y-2">
                  {item.vacunas.map((vacuna) => (
                    <li key={vacuna} className="flex items-center gap-2 text-gray-600">
                      <div className="w-2 h-2 bg-[#6B8E9F] rounded-full" />
                      {vacuna}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20 bg-gradient-to-br from-[#6B8E9F]/5 to-white">
        <div className="w-full px-6 lg:px-12">
          <div className="text-center mb-16 reveal-on-scroll opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Tips de Cuidado
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Consejos prácticos para mantener a tu mascota saludable y feliz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip, index) => (
              <div
                key={tip.title}
                className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 reveal-on-scroll opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <tip.icon className="w-10 h-10 text-[#6B8E9F] mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{tip.title}</h3>
                <p className="text-gray-600 text-sm">{tip.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reseñas Section */}
      <section ref={resenasRef} className="py-20 bg-gray-800">
        <div className="w-full px-6 lg:px-12">
          <div className="text-center mb-16 reveal-on-scroll opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Experiencias reales de dueños de mascotas que confían en nosotros.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resenas.map((resena, index) => (
              <div
                key={resena.nombre}
                className="bg-gray-700 p-8 rounded-2xl reveal-on-scroll opacity-0 hover:bg-gray-600 transition-colors duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Quote className="w-10 h-10 text-[#6B8E9F] mb-4" />
                <p className="text-gray-300 mb-6 leading-relaxed">{resena.texto}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">{resena.nombre}</p>
                    <p className="text-gray-400 text-sm">{resena.mascota}</p>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: resena.estrellas }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#6B8E9F]">
        <div className="w-full px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center reveal-on-scroll opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Necesitas una cita?
            </h2>
            <p className="text-white/80 mb-8">
              Agenda una cita hoy mismo y recibe la mejor atención para tu mascota.
            </p>
            <Link
              to="/citas"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#6B8E9F] rounded-full font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105"
            >
              Agendar Ahora
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
