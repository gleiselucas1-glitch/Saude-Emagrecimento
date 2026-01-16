
import React from 'react';
import { HomeIcon, BookOpenIcon, HeartIcon, GraduationCapIcon } from './Icons';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: 'home', label: 'Início', icon: HomeIcon },
  { id: 'recipes', label: 'Receitas', icon: BookOpenIcon },
  { id: 'favorites', label: 'Favoritos', icon: HeartIcon },
  { id: 'education', label: 'Educação', icon: GraduationCapIcon },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-lg border-t border-border z-50 max-w-lg mx-auto">
      <div className="flex justify-around items-center h-full">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
              activeTab === item.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
