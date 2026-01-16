
import React from 'react';
import { Recipe } from '../types';
import { XIcon, HeartIcon, ClockIcon, UsersIcon } from './Icons';

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  imageUrl: string;
}

export const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onClose, isFavorite, onToggleFavorite, imageUrl }) => {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center animate-fade-in" onClick={onClose}>
      <div className="fixed inset-0 max-w-lg mx-auto bg-background flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="relative h-64">
          <img src={imageUrl} alt={recipe.name} className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <button onClick={onClose} className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
            <XIcon className="w-6 h-6"/>
          </button>
           <button onClick={onToggleFavorite} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
            <HeartIcon className={`w-6 h-6 ${isFavorite ? 'text-red-500 fill-current' : ''}`} />
          </button>
          <div className="absolute bottom-4 left-4 right-4">
            <h1 className="font-display text-3xl font-bold text-white">{recipe.name}</h1>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 gap-4 mb-6 text-center">
            <div className="bg-secondary p-3 rounded-lg">
                <ClockIcon className="w-6 h-6 mx-auto text-primary mb-1"/>
                <p className="text-sm font-semibold text-secondary-foreground">{recipe.time} min</p>
                <p className="text-xs text-muted-foreground">Preparo</p>
            </div>
             <div className="bg-secondary p-3 rounded-lg">
                <UsersIcon className="w-6 h-6 mx-auto text-primary mb-1"/>
                <p className="text-sm font-semibold text-secondary-foreground">{recipe.servings} porções</p>
                <p className="text-xs text-muted-foreground">Rendimento</p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold mb-3 text-foreground">Ingredientes</h2>
            <ul className="space-y-2 list-disc list-inside text-muted-foreground">
              {recipe.ingredients.map((ing, i) => <li key={i} className="text-sm">{ing}</li>)}
            </ul>
          </div>
          <div className="mt-6">
            <h2 className="font-display text-xl font-semibold mb-3 text-foreground">Modo de Preparo</h2>
            <ol className="space-y-3 text-muted-foreground">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-shrink-0 bg-primary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">{i + 1}</span>
                  <p className="text-sm">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
