
import React from 'react';
import { SearchIcon, HeartIcon, BookOpenIcon, GraduationCapIcon } from './Icons';

interface QuickActionsProps {
  onNavigate: (tab: string) => void;
  onSearchFocus: () => void;
}

const actions = [
  { id: 'search', label: 'Buscar', icon: SearchIcon, action: 'search' },
  { id: 'favorites', label: 'Favoritos', icon: HeartIcon, action: 'favorites' },
  { id: 'all', label: 'Ver Todas', icon: BookOpenIcon, action: 'recipes' },
  { id: 'tips', label: 'Dicas', icon: GraduationCapIcon, action: 'education' },
];

export const QuickActions: React.FC<QuickActionsProps> = ({ onNavigate, onSearchFocus }) => {
  const handleClick = (action: string) => {
    if (action === 'search') {
      onSearchFocus();
    } else {
      onNavigate(action);
    }
  };

  return (
    <div className="grid grid-cols-4 gap-4">
      {actions.map(action => (
        <button
          key={action.id}
          onClick={() => handleClick(action.action)}
          className="flex flex-col items-center gap-2 text-center"
        >
          <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-sm hover:bg-primary/20 transition-colors">
            <action.icon className="w-6 h-6" />
          </div>
          <span className="text-xs font-medium text-muted-foreground">{action.label}</span>
        </button>
      ))}
    </div>
  );
};
