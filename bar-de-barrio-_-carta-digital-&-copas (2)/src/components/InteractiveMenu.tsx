import React, { useState, useMemo } from 'react';
import { CATEGORIES, COCKTAILS } from '../data/cocktailsData';
import { CategoryId, CocktailItem, FlavorProfile, Allergen } from '../types';
import {
  Search,
  Filter,
  Flame,
  Sparkles,
  GlassWater,
  Wine,
  Beer,
  CupSoda,
  Citrus,
  ShieldCheck,
  UtensilsCrossed,
  Info,
  Plus,
  Check,
  X,
  Droplets,
  Award,
  AlertTriangle,
  ChevronRight,
  Zap,
  SlidersHorizontal
} from 'lucide-react';

interface InteractiveMenuProps {
  onAddToComanda: (item: CocktailItem) => void;
  comandaIds: string[];
}

export const InteractiveMenu: React.FC<InteractiveMenuProps> = ({
  onAddToComanda,
  comandaIds
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFlavor, setSelectedFlavor] = useState<FlavorProfile | 'all'>('all');
  const [onlyMocktails, setOnlyMocktails] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CocktailItem | null>(null);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Helper icon lookup
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-4 h-4 text-amber-400" />;
      case 'GlassWater': return <GlassWater className="w-4 h-4 text-amber-400" />;
      case 'Wine': return <Wine className="w-4 h-4 text-amber-400" />;
      case 'Beer': return <Beer className="w-4 h-4 text-amber-400" />;
      case 'CupSoda': return <CupSoda className="w-4 h-4 text-amber-400" />;
      case 'Citrus': return <Citrus className="w-4 h-4 text-amber-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4 text-amber-400" />;
      case 'UtensilsCrossed': return <UtensilsCrossed className="w-4 h-4 text-amber-400" />;
      default: return <Sparkles className="w-4 h-4 text-amber-400" />;
    }
  };

  const flavorList: { id: FlavorProfile; label: string }[] = [
    { id: 'ahumado', label: 'Ahumado 🪵' },
    { id: 'dulce', label: 'Dulce 🍯' },
    { id: 'acido', label: 'Ácido / Cítrico 🍋' },
    { id: 'amargo', label: 'Amargo 🍊' },
    { id: 'herbal', label: 'Herbal 🌿' },
    { id: 'frutal', label: 'Frutal 🍓' },
    { id: 'seco', label: 'Seco / Robusto 🍸' }
  ];

  // Filtered dataset logic
  const filteredCocktails = useMemo(() => {
    return COCKTAILS.filter((item) => {
      // Category match
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }

      // Search match
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchIngredients = item.ingredients.some((ing) => ing.toLowerCase().includes(query));
        const matchCategory = item.category.toLowerCase().includes(query);
        if (!matchName && !matchDesc && !matchIngredients && !matchCategory) {
          return false;
        }
      }

      // Flavor profile filter
      if (selectedFlavor !== 'all' && !item.flavors.includes(selectedFlavor)) {
        return false;
      }

      // Only mocktails toggle
      if (onlyMocktails && item.abv > 0) {
        return false;
      }

      return true;
    });
  }, [activeCategory, searchQuery, selectedFlavor, onlyMocktails]);

  return (
    <section id="carta" className="py-20 bg-zinc-950 text-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Experiencia Gastronómica & Mixología</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100">
            Carta Interactiva & Bebidas de Autor
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Explora nuestros cócteles exclusivos, selección de vinos, cervezas craft, tónicas y maridajes gourmet. Filtra según tu perfil de sabor o preferencia sin alcohol.
          </p>
        </div>

        {/* Search Bar & Primary Filters */}
        <div className="bg-zinc-900/80 border border-amber-500/20 rounded-2xl p-4 sm:p-6 mb-8 backdrop-blur-md shadow-2xl space-y-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            {/* Search Input */}
            <div className="relative w-full md:flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
              <input
                type="text"
                placeholder="Buscar cóctel, vino, ingrediente (ej: Mezcal, Gin, Trufa, Alhambra...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-3 bg-zinc-950/90 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                id="search-menu-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Toggle: 0.0% Alcohol & Filter Button */}
            <div className="flex items-center gap-3 w-full md:w-auto shrink-0 justify-between md:justify-end">
              <button
                onClick={() => setOnlyMocktails(!onlyMocktails)}
                className={`px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  onlyMocktails
                    ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50 shadow-lg shadow-emerald-900/30'
                    : 'bg-zinc-950/80 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                }`}
                id="filter-mocktails-toggle"
              >
                <ShieldCheck className={`w-4 h-4 ${onlyMocktails ? 'text-emerald-400' : 'text-zinc-400'}`} />
                <span>Solo 0.0% Sin Alcohol</span>
              </button>

              <button
                onClick={() => setShowFiltersMobile(!showFiltersMobile)}
                className="md:hidden px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs font-semibold flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                <span>Sabores</span>
              </button>
            </div>
          </div>

          {/* Flavor Profile Pills (Desktop or Toggleable Mobile) */}
          <div className={`pt-2 border-t border-zinc-800/80 ${showFiltersMobile ? 'block' : 'hidden md:block'}`}>
            <div className="flex flex-wrap items-center gap-2 pt-1 pb-1">
              <span className="text-xs font-semibold text-amber-400/90 shrink-0 uppercase tracking-wider mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Sabor:
              </span>

              <button
                onClick={() => setSelectedFlavor('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all ${
                  selectedFlavor === 'all'
                    ? 'bg-amber-500 text-zinc-950 font-bold shadow-md'
                    : 'bg-zinc-950/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                }`}
              >
                Todos
              </button>

              {flavorList.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setSelectedFlavor(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all ${
                    selectedFlavor === f.id
                      ? 'bg-amber-500 text-zinc-950 font-bold shadow-md'
                      : 'bg-zinc-950/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pb-4 mb-8 border-b border-zinc-800/80">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-zinc-950 shadow-lg shadow-amber-500/20 font-bold ring-1 ring-amber-300'
                    : 'bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 border border-zinc-800'
                }`}
                id={`category-tab-${cat.id}`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid Items */}
        {filteredCocktails.length === 0 ? (
          <div className="text-center py-16 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 space-y-3">
            <Info className="w-10 h-10 text-amber-400 mx-auto opacity-70" />
            <h3 className="text-xl font-bold text-zinc-200">No se encontraron resultados</h3>
            <p className="text-zinc-400 text-sm max-w-md mx-auto">
              Prueba a borrar la búsqueda o seleccionar otro filtro de sabor o categoría para descubrir nuestras bebidas.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSelectedFlavor('all');
                setOnlyMocktails(false);
              }}
              className="px-5 py-2.5 rounded-xl bg-amber-500 text-zinc-950 text-xs font-bold uppercase tracking-wider hover:bg-amber-400 transition-colors"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCocktails.map((item) => {
              const isAddedToComanda = comandaIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  className="group bg-zinc-900/70 border border-zinc-800/90 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between"
                  id={`cocktail-card-${item.id}`}
                >
                  <div>
                    {/* Image Header with Badge Overlay */}
                    <div className="relative h-56 w-full overflow-hidden bg-zinc-950">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {item.isSignature && (
                          <span className="px-2.5 py-1 rounded-md bg-amber-500 text-zinc-950 text-[10px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                            <Award className="w-3 h-3" /> Autor
                          </span>
                        )}
                        {item.isBestseller && (
                          <span className="px-2.5 py-1 rounded-md bg-rose-500 text-zinc-100 text-[10px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                            <Flame className="w-3 h-3" /> Popular
                          </span>
                        )}
                        {item.isNew && (
                          <span className="px-2.5 py-1 rounded-md bg-emerald-500 text-zinc-950 text-[10px] font-bold uppercase tracking-wider shadow-md">
                            Nuevo
                          </span>
                        )}
                        {item.abv === 0 && (
                          <span className="px-2.5 py-1 rounded-md bg-teal-500 text-zinc-950 text-[10px] font-bold uppercase tracking-wider shadow-md">
                            0.0% Sin Alcohol
                          </span>
                        )}
                      </div>

                      {/* Price Badge */}
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-zinc-950/90 border border-amber-500/40 text-amber-400 font-bold text-base shadow-xl backdrop-blur-md">
                        {item.price.toFixed(2)} €
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 space-y-3">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-xs text-amber-400/80 font-medium mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>

                      <p className="text-zinc-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Ingredients Chips */}
                      <div className="pt-1 flex flex-wrap gap-1">
                        {item.ingredients.slice(0, 4).map((ing, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-950/80 text-zinc-300 border border-zinc-800"
                          >
                            {ing}
                          </span>
                        ))}
                        {item.ingredients.length > 4 && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-950/80 text-zinc-500">
                            +{item.ingredients.length - 4}
                          </span>
                        )}
                      </div>

                      {/* ABV & Glass Type Indicator */}
                      <div className="pt-2 flex items-center justify-between text-[11px] text-zinc-400 border-t border-zinc-800/60">
                        <span className="flex items-center gap-1 font-mono">
                          <Droplets className="w-3.5 h-3.5 text-amber-400/80" />
                          <span>{item.abv > 0 ? `${item.abv}% Vol. Alc.` : '0.0% Sin Alcohol'}</span>
                        </span>
                        <span className="text-zinc-400 truncate max-w-[150px]">
                          {item.glassType}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-2">
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="w-full py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-amber-300 hover:border-amber-500/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                      id={`detail-item-${item.id}`}
                    >
                      <Info className="w-3.5 h-3.5 text-amber-400" />
                      <span>Detalles</span>
                    </button>

                    <button
                      onClick={() => onAddToComanda(item)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        isAddedToComanda
                          ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-zinc-950'
                      }`}
                      id={`add-comanda-${item.id}`}
                    >
                      {isAddedToComanda ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Añadido</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Mi Comanda</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-zinc-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col my-auto">
            {/* Modal Header Image */}
            <div className="relative h-64 w-full shrink-0">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />

              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-amber-400 border border-zinc-800 backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold block mb-1">
                    {selectedItem.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-100">
                    {selectedItem.name}
                  </h3>
                </div>
                <div className="text-2xl font-bold text-amber-400 font-serif">
                  {selectedItem.price.toFixed(2)} €
                </div>
              </div>
            </div>

            {/* Modal Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 text-sm text-zinc-300 leading-relaxed">
              <div>
                <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-2">Descripción</h4>
                <p>{selectedItem.description}</p>
              </div>

              {/* Head Bartender Note */}
              {selectedItem.headBartenderNote && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-1">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>Nota del Head Bartender</span>
                  </div>
                  <p className="text-xs text-amber-200/90 italic">
                    "{selectedItem.headBartenderNote}"
                  </p>
                </div>
              )}

              {/* Ingredients & Flavors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-2">Ingredientes Receta</h4>
                  <ul className="space-y-1">
                    {selectedItem.ingredients.map((ing, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-zinc-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-2">Servicio & Copa</h4>
                  <p className="text-xs text-zinc-200 font-semibold">{selectedItem.glassType}</p>
                  <p className="text-xs text-zinc-400 mt-1">Graduación: {selectedItem.abv}% Vol.</p>
                </div>
              </div>

              {/* Pairing Tip */}
              {selectedItem.pairing && (
                <div>
                  <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-1">Sugerencia de Maridaje</h4>
                  <p className="text-xs text-amber-300/90">{selectedItem.pairing}</p>
                </div>
              )}

              {/* Allergens warning */}
              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Alergenos: {selectedItem.allergens.join(', ') || 'Ninguno'}</span>
                </span>
              </div>
            </div>

            {/* Modal Action Bar */}
            <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between shrink-0">
              <button
                onClick={() => setSelectedItem(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-zinc-400 hover:text-zinc-100"
              >
                Cerrar
              </button>

              <button
                onClick={() => {
                  onAddToComanda(selectedItem);
                  setSelectedItem(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Añadir a mi Comanda</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
