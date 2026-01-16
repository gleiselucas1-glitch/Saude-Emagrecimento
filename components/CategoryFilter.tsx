
import React from 'react';

interface CategoryFilterProps {
  selected: string;
  onChange: (category: string) => void;
}

const categories = ['Todas', 'Saladas', 'Sopas', 'Prato Principal', 'Bebidas', 'Café da Manhã'];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selected, onChange }) => {
  return (
    <div className="flex space-x-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 flex-shrink-0 ${
            selected === category
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-primary/10'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
