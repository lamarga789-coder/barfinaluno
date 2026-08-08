import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryCategory, GalleryItem } from '../types';
import { Camera, X, Sparkles, ZoomIn, Wine, Disc, Building2, Crown } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories: { id: GalleryCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'Todo', icon: <Sparkles className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'local', label: 'El Local', icon: <Building2 className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'cocktails', label: 'Mixología & Tragos', icon: <Wine className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'vip', label: 'Zonas VIP', icon: <Crown className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'events', label: 'Ambiente & DJ', icon: <Disc className="w-3.5 h-3.5 text-amber-400" /> }
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <section id="galeria" className="py-20 bg-zinc-950 text-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5" />
            <span>Galería Fotográfica Elegante</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100">
            Atmósfera, Detalles & Experiencia
          </h2>
          <p className="text-zinc-400 text-base">
            Un recorrido visual por nuestros espacios, la elaboración de cócteles de autor y la sofisticación que envuelve cada noche.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20 scale-105'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
              }`}
              id={`gallery-cat-${cat.id}`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 transition-all duration-300"
              id={`gallery-item-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="p-2 rounded-full bg-zinc-950/80 text-amber-400 border border-amber-500/30">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-1 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-zinc-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-amber-400 border border-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-h-[70vh] bg-zinc-950">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full max-h-[70vh] object-contain mx-auto"
              />
            </div>

            <div className="p-6 bg-zinc-950 border-t border-zinc-800">
              <h3 className="font-serif text-2xl font-bold text-zinc-100 mb-2">
                {selectedImage.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
