import React from 'react';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import GoldButton from './GoldButton';

const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-4">
            Localização Estratégica
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            Escritório situado em ponto central de Porto Alegre, com fácil acesso aos principais fóruns e tribunais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Contact Info Card */}
          <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border-t-4 border-gold-500 flex flex-col justify-center">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-navy-50 p-3 rounded-full shrink-0">
                  <MapPin className="w-6 h-6 text-navy-900" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-950 mb-2">Nosso Endereço</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Av. Carlos Gomes, 1234 - Sala 501<br />
                    Bairro Auxiliadora<br />
                    Porto Alegre - RS<br />
                    CEP 90480-000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-navy-50 p-3 rounded-full shrink-0">
                  <Clock className="w-6 h-6 text-navy-900" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-950 mb-2">Horário de Atendimento</h3>
                  <p className="text-gray-600">
                    Segunda a Sexta: 09:00 - 18:00<br />
                    <span className="text-gold-600 font-medium">Plantão Criminal 24h</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-navy-50 p-3 rounded-full shrink-0">
                  <Phone className="w-6 h-6 text-navy-900" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-950 mb-2">Contato</h3>
                  <p className="text-gray-600">
                    (51) 99999-9999<br />
                    contato@rpiadvocacia.com.br
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <GoldButton className="w-full justify-center">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Abrir no Google Maps
                </GoldButton>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-navy-900 rounded-lg shadow-lg overflow-hidden min-h-[400px] relative">
            {/* In a real app, this would be a Google Maps iframe or component */}
            <div className="absolute inset-0 bg-navy-800 flex items-center justify-center">
              <div className="text-center p-8 opacity-50">
                <MapPin className="w-16 h-16 text-gold-500 mx-auto mb-4" />
                <p className="text-white text-lg font-medium">Mapa Interativo</p>
                <p className="text-gray-400 text-sm mt-2">Carregando visualização do mapa...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
