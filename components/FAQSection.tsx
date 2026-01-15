import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Fui intimado para ir à delegacia, devo ir?",
      answer: "Jamais compareça à delegacia sem a presença de um advogado. O que você disser poderá ser usado contra você. Entre em contato conosco imediatamente para que possamos analisar o inquérito antes do seu depoimento."
    },
    {
      question: "O atendimento é sigiloso?",
      answer: "Sim. O sigilo advogado-cliente é absoluto e protegido por lei. Todas as informações compartilhadas conosco são estritamente confidenciais."
    },
    {
      question: "Vocês atendem apenas em Porto Alegre?",
      answer: "Nossa sede é na região, mas atuamos em Toda Região Metropolitana de Porto Alegre e, em casos específicos, em território nacional, inclusive através de atendimento online."
    },
    {
      question: "Como funciona o pagamento?",
      answer: "Seguimos a tabela da OAB/RS, mas oferecemos condições flexíveis dependendo da complexidade do caso. Tudo é formalizado através de contrato de honorários transparente."
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-white text-navy-950 border-t border-gray-100" aria-labelledby="faq-title">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-12 md:mb-16">
            <span className="text-gold-700 font-bold tracking-widest uppercase text-xs mb-3 block">Suporte</span>
            <h2 id="faq-title" className="text-3xl md:text-5xl font-bold tracking-tight text-navy-950">
            Dúvidas Frequentes
            </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50 transition-all duration-300 hover:border-gold-500/50 hover:bg-white hover:shadow-md">
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-4 focus:ring-gold-500/30 focus:ring-inset transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-content-${index}`}
                id={`faq-btn-${index}`}
              >
                <span className={`font-bold text-sm md:text-base pr-4 ${openIndex === index ? 'text-gold-800' : 'text-navy-900'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gold-700 flex-shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" aria-hidden="true" />
                )}
              </button>
              
              <div 
                id={`faq-content-${index}`}
                role="region"
                aria-labelledby={`faq-btn-${index}`}
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-gray-700 text-sm leading-relaxed border-t border-gray-200 mt-2">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;