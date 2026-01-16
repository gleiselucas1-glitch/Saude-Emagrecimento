
import React from 'react';

type SearchType = 'Tudo' | 'Nome' | 'Ingredientes';

interface SearchTypeToggleProps {
  selected: SearchType;
  onChange: (type: SearchType) => void;
}

const types: SearchType[] = ['Tudo', 'Nome', 'Ingredientes'];

export const SearchTypeToggle: React.FC<SearchTypeToggleProps> = ({ selected, onChange }) => {
  return (
    <div className="flex bg-secondary p-1 rounded-full w-full">
      {types.map(type => (
        <button
          key={type}
          onClick={() => onChange(type)}
          className={`w-full text-center px-2 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 focus:outline-none ${
            selected === type
              ? 'bg-white text-primary shadow'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-pressed={selected === type}
        >
          {type}
        </button>
      ))}
    </div>
  );
};
