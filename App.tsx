
import React, { useState, useMemo, useRef } from 'react';
import { recipes } from './data/recipes';
import { Recipe } from './types';
import { useFavorites } from './hooks/useFavorites';
import { BottomNav } from './components/BottomNav';
import { HeroBanner } from './components/HeroBanner';
import { QuickActions } from './components/QuickActions';
import { RecipeCard } from './components/RecipeCard';
import { RecipeDetail } from './components/RecipeDetail';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { HealthTips } from './components/HealthTips';
import { ChevronRightIcon, LeafIcon } from './components/Icons';
import { SearchTypeToggle } from './components/SearchTypeToggle';
import { GeminiRecipeGenerator } from './components/GeminiRecipeGenerator';
import { EmailCapture } from './components/EmailCapture';
import { FloatingNotifications } from './components/FloatingNotifications';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchType, setSearchType] = useState<'Tudo' | 'Nome' | 'Ingredientes'>('Tudo');
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const searchInputRef = useRef<HTMLDivElement>(null);
  
  const getRecipeImage = (imageName: string) => {
    const imageMap: { [key: string]: string } = {
        'salad.jpg': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
        'soup.jpg': 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop',
        'chicken.jpg': 'https://images.unsplash.com/photo-1560534122-316b24515082?q=80&w=800&auto=format&fit=crop',
        'fish.jpg': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop',
        'smoothie.jpg': 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=800&auto=format&fit=crop',
        'oats.jpg': 'https://images.unsplash.com/photo-1557922733-0de45b0a365f?q=80&w=800&auto=format&fit=crop',
        'quinoa.jpg': 'https://images.unsplash.com/photo-1555949258-2654b6b12a32?q=80&w=800&auto=format&fit=crop',
        'lentil.jpg': 'https://images.unsplash.com/photo-1590450534524-785f5b5c5e3d?q=80&w=800&auto=format&fit=crop',
    };
    return imageMap[imageName] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop';
  };

  const searchPlaceholder = useMemo(() => {
    if (searchType === 'Nome') return 'Buscar pelo nome da receita...';
    if (searchType === 'Ingredientes') return 'Buscar por um ingrediente...';
    return 'Buscar por nome ou ingrediente...';
  }, [searchType]);

  const filteredRecipes = useMemo(() => {
    let filtered = recipes;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      if (query) {
        filtered = filtered.filter(r => {
          const nameMatch = r.name.toLowerCase().includes(query);
          const ingredientMatch = r.ingredients.some(i => i.toLowerCase().includes(query));

          if (searchType === 'Nome') {
              return nameMatch;
          }
          if (searchType === 'Ingredientes') {
              return ingredientMatch;
          }
          return nameMatch || ingredientMatch;
        });
      }
    }
    
    if (selectedCategory !== 'Todas') {
      filtered = filtered.filter(r => r.category === selectedCategory);
    }
    
    return filtered;
  }, [searchQuery, selectedCategory, searchType]);

  const favoriteRecipes = useMemo(() => {
    return recipes.filter(r => favorites.includes(r.id));
  }, [favorites]);

  const handleSearchFocus = () => {
    setActiveTab('recipes');
    setTimeout(() => {
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const renderHomeTab = () => (
    <div className="space-y-8 pb-24 animate-fade-in">
      <header className="flex items-center justify-between px-4 pt-6">
        <div>
          <p className="text-sm text-muted-foreground">Bem-vindo(a) ao</p>
          <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
            <LeafIcon className="w-6 h-6 text-primary" />
            Saúde & Receitas
          </h1>
        </div>
      </header>

      <HeroBanner />

      <section className="px-4">
        <h2 className="font-display text-lg font-semibold mb-4">Acesso Rápido</h2>
        <QuickActions onNavigate={setActiveTab} onSearchFocus={handleSearchFocus} />
      </section>

      <section>
        <div className="flex items-center justify-between mb-4 px-4">
          <h2 className="font-display text-lg font-semibold">Receitas Populares</h2>
          <button 
            onClick={() => setActiveTab('recipes')}
            className="flex items-center gap-1 text-sm text-primary font-medium"
          >
            Ver todas
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
        <div className="flex overflow-x-auto space-x-4 px-4 pb-2 scrollbar-hide">
          {recipes.slice(0, 4).map(recipe => (
             <div key={recipe.id} className="w-2/3 flex-shrink-0">
                <RecipeCard
                  recipe={recipe}
                  onSelect={setSelectedRecipe}
                  isFavorite={isFavorite(recipe.id)}
                  onToggleFavorite={() => toggleFavorite(recipe.id)}
                  imageUrl={getRecipeImage(recipe.image)}
                />
             </div>
          ))}
           <div className="w-1 flex-shrink-0"></div>
        </div>
      </section>

      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold">Dicas de Saúde</h2>
          <button 
            onClick={() => setActiveTab('education')}
            className="flex items-center gap-1 text-sm text-primary font-medium"
          >
            Ver mais
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
        <HealthTips />
      </section>
    </div>
  );

  const renderRecipesTab = () => (
    <div className="pb-24 animate-fade-in">
      <header className="sticky top-0 bg-background/80 backdrop-blur-lg z-30 px-4 pt-6 pb-3 border-b border-border space-y-4">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Receitas
        </h1>
        <div ref={searchInputRef}>
          <SearchBar 
            value={searchQuery} 
            onChange={setSearchQuery}
            placeholder={searchPlaceholder}
          />
        </div>
        <div>
          <SearchTypeToggle 
            selected={searchType}
            onChange={setSearchType}
          />
        </div>
        <div>
          <CategoryFilter 
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>
      </header>

      <div className="px-4 pt-4">
        <div className="mb-4">
          <GeminiRecipeGenerator />
        </div>
        {filteredRecipes.length === 0 && searchQuery.length > 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhuma receita encontrada para "{searchQuery}".</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredRecipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onSelect={setSelectedRecipe}
                isFavorite={isFavorite(recipe.id)}
                onToggleFavorite={() => toggleFavorite(recipe.id)}
                imageUrl={getRecipeImage(recipe.image)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderFavoritesTab = () => (
    <div className="pb-24 animate-fade-in">
      <header className="px-4 pt-6 pb-4">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Meus Favoritos
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {favoriteRecipes.length} {favoriteRecipes.length === 1 ? 'receita salva' : 'receitas salvas'}
        </p>
      </header>

      <div className="px-4">
        {favoriteRecipes.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">❤️</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-lg">Sem favoritos ainda</h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              Toque no coração de uma receita para salvá-la aqui para mais tarde.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {favoriteRecipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onSelect={setSelectedRecipe}
                isFavorite={true}
                onToggleFavorite={() => toggleFavorite(recipe.id)}
                imageUrl={getRecipeImage(recipe.image)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderEducationTab = () => (
    <div className="pb-24 px-4 animate-fade-in">
      <header className="pt-6 pb-6">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Educação
          </h1>
          <p className="text-muted-foreground">Aprenda mais sobre uma vida saudável.</p>
      </header>
      
      <HealthTips showAll />
      
      <section className="mt-8 p-6 rounded-3xl bg-primary/10 border border-primary/20">
        <h3 className="font-display text-lg font-semibold text-foreground mb-3">
          Sobre o Emagrecimento Saudável
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          O emagrecimento saudável não se trata de dietas restritivas, mas de criar 
          hábitos alimentares equilibrados e sustentáveis. Foque em alimentos naturais, 
          ricos em nutrientes, e evite ultraprocessados.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Lembre-se: cada pessoa é única. Consulte sempre um profissional de saúde 
          para orientações personalizadas ao seu caso.
        </p>
      </section>

      <EmailCapture />

    </div>
  );

  return (
    <main className="min-h-screen bg-background max-w-lg mx-auto shadow-2xl shadow-slate-300/30">
      {activeTab === 'home' && renderHomeTab()}
      {activeTab === 'recipes' && renderRecipesTab()}
      {activeTab === 'favorites' && renderFavoritesTab()}
      {activeTab === 'education' && renderEducationTab()}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {selectedRecipe && (
        <RecipeDetail
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          isFavorite={isFavorite(selectedRecipe.id)}
          onToggleFavorite={() => toggleFavorite(selectedRecipe.id)}
          imageUrl={getRecipeImage(selectedRecipe.image)}
        />
      )}
      <FloatingNotifications />
    </main>
  );
};

export default App;
