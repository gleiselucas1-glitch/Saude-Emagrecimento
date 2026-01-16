
import React from 'react';

export const HeroBanner: React.FC = () => {
  return (
    <div className="px-4">
      <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-3xl p-6 flex items-center shadow-lg shadow-green-200/50">
        <div className="flex-1">
          <h2 className="font-display text-2xl font-bold text-white mb-2">Coma bem, viva melhor.</h2>
          <p className="text-green-100 text-sm mb-4">Descubra receitas que nutrem seu corpo e alma.</p>
          <a 
            href="https://pay.cakto.com.br/7gmhsii_669129"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-green-600 font-semibold py-2 px-4 rounded-full text-sm shadow-md hover:bg-green-50 transition-transform transform hover:scale-105 inline-block"
          >
            Emagreça já, clique aqui!
          </a>
        </div>
        <div className="w-24 h-24 relative -mr-2">
            <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop" alt="Bowl de frutas e vegetais" className="w-full h-full object-cover rounded-full shadow-xl" />
        </div>
      </div>
    </div>
  );
};
