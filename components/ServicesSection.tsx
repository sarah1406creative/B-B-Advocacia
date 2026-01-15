import React from 'react';
import { Gavel, Lock, Users, FileSearch, ShieldCheck, Scale, FileText, Siren, ArrowUpRight } from 'lucide-react';

const ServicesSection: React.FC = () => {
  const areas = [
    { title: "Tribunal do Júri", desc: "Defesa especializada em crimes dolosos contra a vida.", icon: <Users /> },
    { title: "Tráfico de Drogas", desc: "Estratégias defensivas em crimes da Lei de Drogas.", icon: <Lock /> },
    { title: "Maria da Penha", desc: "Atuação em casos de violência doméstica e familiar.", icon: <ShieldCheck /> },
    { title: "Crimes Digitais", desc: "Crimes cibernéticos, fraudes e delitos virtuais.", icon: <FileSearch /> },
    { title: "Habeas Corpus", desc: "Medidas urgentes para garantia da liberdade.", icon: <Scale /> },
    { title: "Execução Penal", desc: "Progressão de regime, livramento condicional e remição.", icon: <Gavel /> },
    { title: "Crimes Econômicos", desc: "Crimes tributários, lavagem de dinheiro e compliance.", icon: <FileText /> },
    { title: "Inquérito Policial", desc: "Acompanhamento desde a fase investigativa.", icon: <Siren /> },
  ];

  return (
    <section className="py-16 md:py-28 bg-white text-navy-950" aria-label="Áreas de Atuação">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold-700 font-bold tracking-widest uppercase text-xs mb-3 block">Expertise</span>
            <h2 className="text-3xl md:text-5xl font-bold text-navy-950 tracking-tight">
              Áreas de Atuação
            </h2>
            <div className="w-20 h-1 bg-gold-500 mt-6"></div>
          </div>
          <p className="text-gray-700 font-light text-base md:text-lg max-w-md text-left">
            Cobrimos todas as esferas do Direito Penal com rigor técnico, estratégia processual e discrição absoluta.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => (
            <div 
              key={index} 
              className="group relative p-6 md:p-8 bg-white border border-gray-200 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-navy-900/5 hover:-translate-y-2 hover:border-gold-500/30 overflow-hidden"
              tabIndex={0}
              role="article"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true">
                <ArrowUpRight className="text-gold-500 w-5 h-5" />
              </div>

              <div className="w-12 h-12 md:w-14 md:h-14 bg-navy-50 text-navy-900 rounded-lg flex items-center justify-center mb-4 md:mb-6 group-hover:bg-navy-950 group-hover:text-gold-500 transition-colors duration-300">
                {React.cloneElement(area.icon as React.ReactElement, { size: 24, strokeWidth: 1.5, "aria-hidden": "true" })}
              </div>
              
              <h3 className="text-lg font-bold text-navy-950 mb-3 group-hover:text-gold-700 transition-colors">
                {area.title}
              </h3>
              
              <p className="text-sm text-gray-700 leading-relaxed group-hover:text-gray-900">
                {area.desc}
              </p>

              <div className="absolute bottom-0 left-0 w-full h-1 bg-gold-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;