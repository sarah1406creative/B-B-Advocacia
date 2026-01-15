import React from 'react';
import { Star } from 'lucide-react';

const ReviewsSection: React.FC = () => {
  const reviews = [
    {
      name: "Carlos Eduardo",
      time: "há 2 meses",
      text: "Excelente atendimento! O Dr. Germano foi muito atencioso e resolveu meu problema com agilidade e competência. Recomendo fortemente.",
      initial: "C"
    },
    {
      name: "Fernanda Souza",
      time: "há 5 meses",
      text: "Profissionais de extrema confiança. Me senti segura durante todo o processo. A clareza nas explicações fez toda a diferença.",
      initial: "F"
    },
    {
      name: "Roberto Almeida",
      time: "há 1 ano",
      text: "A advocacia superou minhas expectativas. Têm uma visão estratégica que ajudou muito. Equipe séria e dedicada.",
      initial: "R"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-navy-950 text-white border-t border-navy-900" aria-label="Depoimentos de Clientes">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center gap-2 bg-navy-900 border border-navy-800 rounded-full px-4 py-1 mb-4 shadow-sm">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google Logo" className="w-4 h-4" />
                <span className="text-xs font-bold tracking-widest uppercase text-gray-200">Google Reviews</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">O que dizem nossos clientes</h2>
            <div className="flex justify-center items-center gap-2 mt-4 text-gold-500" aria-label="Avaliação geral 5.0 de 5 estrelas">
                <span className="text-3xl font-bold text-white">5.0</span>
                <div className="flex gap-0.5" aria-hidden="true">
                    {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" className="text-gold-500" />)}
                </div>
                <span className="text-sm text-gray-300 ml-2">na avaliação geral</span>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white text-navy-950 p-6 md:p-8 rounded-lg shadow-xl relative transform transition-transform hover:-translate-y-1">
                <div className="absolute top-6 right-6 text-gray-200" aria-hidden="true">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="" className="w-6 h-6 opacity-20 filter grayscale" />
                </div>
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-navy-900 text-gold-500 rounded-full flex items-center justify-center font-bold text-lg border-2 border-gold-500/20">
                        {review.initial}
                    </div>
                    <div>
                        <h4 className="font-bold text-base text-navy-900">{review.name}</h4>
                        <span className="text-xs text-gray-600 font-medium uppercase">{review.time}</span>
                    </div>
                </div>
                <div className="flex text-gold-500 mb-4 gap-0.5" aria-label="5 de 5 estrelas">
                     {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" aria-hidden="true" />)}
                </div>
                <p className="text-sm text-gray-700 italic leading-relaxed">
                    "{review.text}"
                </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <button className="text-gold-500 text-xs md:text-sm font-bold tracking-widest uppercase border-b border-gold-500/30 hover:border-gold-500 pb-1 transition-all hover:text-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-500 rounded">
                Ver todas as avaliações no Google
            </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;