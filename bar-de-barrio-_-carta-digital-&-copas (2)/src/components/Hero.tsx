import React from 'react';
import { GlassWater, MapPin, Sparkles, ArrowDown, MessageCircle, Beer, Clock, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onOpenReservation }) => {
  const handleWhatsApp = () => {
    const text = encodeURIComponent("¡Hola! Me gustaría información para reservar una mesa o pedir en el bar.");
    window.open(`https://wa.me/34600000000?text=${text}`, '_blank');
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-zinc-950 text-zinc-100">
      {/* Background Dark Pub Atmosphere Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1920"
          alt="Bar de Barrio"
          className="w-full h-full object-cover object-center opacity-30 filter scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.12)_0,transparent_75%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
        {/* Top Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest backdrop-blur-md shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Tu Bar de Copas y Cervecería de Barrio</span>
        </div>

        {/* Main Display Headline */}
        <div className="space-y-4">
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance text-zinc-100 leading-[1.1]">
            Las mejores <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 italic">copas, cañas y tapas</span> en el mejor ambiente
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Cañas bien tiradas, copas preparadas con mimo, fútbol en directo y el auténtico ambiente de barrio de siempre. ¡Ven a disfrutar con tus amigos!
          </p>
        </div>

        {/* Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-zinc-950 font-bold text-base shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3"
            id="hero-explore-menu-btn"
          >
            <GlassWater className="w-5 h-5" />
            <span>Ver Carta Digital (QR)</span>
          </button>

          <button
            onClick={handleWhatsApp}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base transition-all shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-3 backdrop-blur-md"
            id="hero-whatsapp-btn"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Contactar por WhatsApp</span>
          </button>
        </div>

        {/* Feature Highlights Ticker / Chips */}
        <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto text-left">
          <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <Beer className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-200">Cañas a 2,20€</p>
              <p className="text-[11px] text-zinc-400">Con tapa de regalo</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-200">Abierto Todos los Días</p>
              <p className="text-[11px] text-zinc-400">De 18:00h a 03:00h</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-200">Plaza Mayor 12</p>
              <p className="text-[11px] text-zinc-400">En el centro del barrio</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-200">Terraza & Pantalla</p>
              <p className="text-[11px] text-zinc-400">Fútbol y buen ambiente</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-2 flex justify-center">
          <button
            onClick={onExploreMenu}
            className="p-2 rounded-full text-zinc-500 hover:text-amber-400 transition-colors animate-bounce"
            aria-label="Ir a la carta"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

