import React from 'react';

const partners = [
  {
    name: "Dr. Roland",
    role: "Sócio Fundador",
    specialty: "Crimes Contra a Vida",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
  },
  {
    name: "Dr. Pessalli",
    role: "Sócio Fundador",
    specialty: "Direito Penal Econômico",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Dr. Isidoro",
    role: "Sócio Fundador",
    specialty: "Execução Penal",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop"
  }
];

const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-16 md:py-24 bg-navy-900 text-white border-t border-navy-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16 items-center">
            <div>
                <span className="text-gold-500 font-bold tracking-widest uppercase text-xs mb-4 block">Nossa Liderança</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Liderança Técnica <br/> e <span className="text-gold-500">Estratégica</span>
                </h2>
            </div>
            <div className="lg:border-l lg:border-navy-700 lg:pl-8">
                <p className="text-gray-300 font-light text-base md:text-lg leading-relaxed">
                    Formada por advogados com visão contemporânea do Direito. Nossa atuação é pautada pela prevenção de riscos e pela construção de soluções que garantem a liberdade.
                </p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="group relative bg-navy-950 rounded-lg overflow-hidden transition-all duration-500 shadow-xl border border-navy-800 hover:border-gold-500/50 hover:shadow-glow">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src={partner.image} 
                  alt={partner.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale hover:grayscale-0"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-90"></div>
                
                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                   <p className="text-gold-500 text-[10px] md:text-xs font-bold tracking-wider uppercase mb-2">{partner.role}</p>
                   <h4 className="text-xl md:text-2xl font-bold mb-1 text-white">{partner.name}</h4>
                   <p className="text-gray-400 text-sm font-light">{partner.specialty}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;