
import React from 'react';

const tips = [
  { title: 'Hidrate-se', content: 'Beba pelo menos 2 litros de água por dia para manter o corpo funcionando bem.' },
  { title: 'Coma mais vegetais', content: 'Inclua uma variedade de vegetais coloridos em suas refeições para obter nutrientes essenciais.' },
  { title: 'Durma o suficiente', content: 'Um sono de qualidade (7-9 horas) é crucial para a recuperação e saúde geral.' },
  { title: 'Movimente-se', content: 'Pratique atividades físicas regularmente. Uma caminhada diária já faz a diferença.' },
  { title: 'Planeje suas refeições', content: 'Planejar o que comer ajuda a fazer escolhas mais saudáveis e a evitar o desperdício.' },
];

interface HealthTipsProps {
  showAll?: boolean;
}

export const HealthTips: React.FC<HealthTipsProps> = ({ showAll = false }) => {
  const displayedTips = showAll ? tips : tips.slice(0, 2);

  return (
    <div className="space-y-4">
      {displayedTips.map((tip, index) => (
        <div key={index} className="p-4 rounded-xl bg-secondary border border-primary/10">
          <h3 className="font-semibold text-secondary-foreground">{tip.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{tip.content}</p>
        </div>
      ))}
    </div>
  );
};
