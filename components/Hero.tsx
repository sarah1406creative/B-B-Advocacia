import React from 'react';
import GoldButton from './GoldButton';
import { Shield, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-navy-950 text-white overflow-hidden pt-32 pb-16 md:pt-48 md:pb-24">
      
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 opacity-80 z-0"></div>
      <div className="absolute top-0 right-0 w-3/4 md:w-1/2 h-full bg-navy-900/30 -skew-x-12 transform translate-x-1/4 pointer-events-none z-0"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl flex flex-col justify-center h-full">
          
          {/* Label / Tag */}
          <div className="inline-flex items-center gap-3 mb-6 md:mb-8 animate-fade-in-down">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
            </span>
            <span className="text-gold-400 text-xs md:text-sm font-bold tracking-widest uppercase">
              Defesa Criminal Especializada
            </span>
          </div>
          
          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold leading-[1.1] text-white mb-6 md:mb-8 tracking-tight">
            Defesa Ética e <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600">
              Estratégia Jurídica.
            </span>
          </h1>
          
          {/* Subheadline */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start mb-8 md:mb-12">
            <div className="w-12 h-[2px] bg-gold-500 mt-3 hidden md:block"></div>
            <p className="text-gray-200 text-base md:text-lg leading-relaxed max-w-xl font-light">
              Atuação combativa e discreta em <strong className="text-white font-medium">Toda Região Metropolitana de Porto Alegre</strong>. 
              Focamos na resolução ágil de conflitos, garantindo segurança para seu futuro e clareza nas decisões processuais.
            </p>
          </div>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-stretch sm:items-start w-full sm:w-auto">
            <GoldButton className="px-8 md:px-10 py-4 text-base w-full sm:w-auto shadow-glow">
              Agendar Atendimento
            </GoldButton>
            
            <button 
              onClick={() => document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center justify-center gap-3 px-6 py-4 text-gray-300 hover:text-white transition-colors border border-navy-800 hover:border-gold-500 rounded-lg w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-navy-950"
            >
              <span className="text-sm font-semibold tracking-wide uppercase">Conhecer Sócios</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Footer of Hero */}
          <div className="mt-12 md:mt-20 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-gray-500 uppercase tracking-wider font-semibold border-t border-navy-800/50 pt-6 md:pt-8 w-full md:w-fit">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-gold-600" />
              <span>Sigilo Absoluto</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-gray-700 rounded-full"></div>
            <div>Plantão 24 Horas</div>
            <div className="hidden sm:block w-1 h-1 bg-gray-700 rounded-full"></div>
            <div>OAB/RS Ativa</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;