import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryCategory, GalleryItem } from '../types';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: 'Ver Todo' },
    { id: 'local', label: 'Barra & Espacios' },
    { id: 'cocktails', label: 'Coctelería' },
    { id: 'vip', label: 'Zona VIP Velvet' },
    { id: 'events', label: 'Noches & DJ Sessions' },
  ];

  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => activeTab === 'all' || item.category === activeTab
  );

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
    }
  };

  return (
    <section id="galeria" className="py-20 bg-stone-950 text-stone-100 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bento Grid Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-stone-800 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Experiencia Visual
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Galería Elegante
            </h2>
            <p className="text-stone-400 text-sm sm:text-base max-w-xl mt-2 leading-relaxed">
              Un vistazo a la atmósfera íntima, la iluminación artesanal y la belleza estética de nuestro local y creaciones.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-black border-amber-500 shadow-md'
                    : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {filteredGallery.map((item, idx) => {
            // Determine bento column span based on index pattern for visual rhythm
            let colSpanClass = 'lg:col-span-4';
            if (idx === 0) colSpanClass = 'lg:col-span-7 lg:row-span-2';
            else if (idx === 1) colSpanClass = 'lg:col-span-5';
            else if (idx === 2) colSpanClass = 'lg:col-span-5';
            else if (idx === 3) colSpanClass = 'lg:col-span-7';

            return (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 hover:border-amber-500/50 transition-all duration-500 min-h-[260px] sm:min-h-[300px] cursor-pointer shadow-lg ${colSpanClass}`}
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent group-hover:from-black/95 transition-colors duration-300" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-stone-950/80 border border-stone-800 text-amber-400 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                    {item.category === 'local' ? 'Espacio' : item.category === 'cocktails' ? 'Mixología' : item.category === 'vip' ? 'Reservado VIP' : 'Eventos'}
                  </span>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-stone-950/80 text-stone-300 group-hover:text-amber-400 border border-stone-800 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Content Caption */}
                <div className="absolute bottom-0 inset-x-0 p-6 z-10 space-y-1">
                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-300 line-clamp-2 font-sans font-normal opacity-90">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 z-50 p-3 rounded-full bg-stone-900 text-stone-400 hover:text-white border border-stone-800"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-stone-900/80 text-white hover:text-amber-400 border border-stone-800"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-stone-900/80 text-white hover:text-amber-400 border border-stone-800"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredGallery[lightboxIndex].image}
              alt={filteredGallery[lightboxIndex].title}
              className="max-h-[70vh] w-auto object-contain rounded-xl border border-stone-800 shadow-2xl"
            />
            <div className="mt-4 text-center space-y-1">
              <h3 className="font-serif text-2xl font-bold text-white">
                {filteredGallery[lightboxIndex].title}
              </h3>
              <p className="text-sm text-stone-400 max-w-xl mx-auto">
                {filteredGallery[lightboxIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
