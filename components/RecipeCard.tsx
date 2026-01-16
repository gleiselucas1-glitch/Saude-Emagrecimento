
import React from 'react';
import { Recipe } from '../types';
import { HeartIcon } from './Icons';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  imageUrl: string;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect, isFavorite, onToggleFavorite, imageUrl }) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  return (
    <div 
      className="bg-card rounded-2xl shadow-md overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-200 group"
      onClick={() => onSelect(recipe)}
    >
      <div className="relative">
        <img src={imageUrl} alt={recipe.name} className="w-full h-32 object-cover" />
        <button 
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center transition-colors"
        >
          <HeartIcon className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-500'}`} />
        </button>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm truncate text-foreground">{recipe.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">{recipe.category}</p>
      </div>
    </div>
  );
};
