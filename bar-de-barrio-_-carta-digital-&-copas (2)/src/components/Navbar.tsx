import React, { useState, useEffect } from 'react';
import { GlassWater, MapPin, Calendar, Menu, X, ShoppingBag, Clock, ShieldCheck, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenComanda: () => void;
  onOpenReservation: () => void;
  comandaCount: number;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenComanda,
  onOpenReservation,
  comandaCount,
  activeSection,
  setActiveSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);

    // Check if open now based on real time
    const checkOpenStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      // Open between 18:00 (6 PM) and 03:00 (3 AM)
      const open = hour >= 18 || hour < 3;
      setIsOpenNow(open);
    };
    checkOpenStatus();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'carta', label: 'Carta Interactiva' },
    { id: 'galeria', label: 'Galería' },
    { id: 'ubicacion', label: 'Mapa y Horarios' },
    { id: 'eventos', label: 'Ambiente & DJ' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-amber-500/20 py-3 shadow-2xl'
          : 'bg-gradient-to-b from-zinc-950/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group text-left"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 p-[1px] shadow-lg shadow-amber-500/10 group-hover:shadow-amber-500/30 transition-all">
              <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center">
                <GlassWater className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-zinc-100 uppercase block leading-none">
                EL RINCONCITO
              </span>
              <span className="text-[10px] tracking-[0.2em] text-amber-400/90 uppercase font-medium block mt-0.5">
                BAR DE COPAS & CERVECERÍA
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  activeSection === link.id
                    ? 'text-amber-400 font-semibold'
                    : 'text-zinc-300 hover:text-amber-300'
                }`}
                id={`nav-link-${link.id}`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-3">
            {/* Live Open Status Indicator Badge */}
            <div
              className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                isOpenNow
                  ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30'
                  : 'bg-zinc-900/60 text-amber-300/80 border-amber-500/20'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span>{isOpenNow ? 'Abierto ahora (18:00 - 03:00)' : 'Abre a las 18:00h'}</span>
            </div>

            {/* Comanda / Wishlist Selector Button */}
            <button
              onClick={onOpenComanda}
              className="relative p-2.5 rounded-xl bg-zinc-900/80 border border-amber-500/20 text-zinc-200 hover:text-amber-300 hover:border-amber-500/40 transition-all group"
              title="Mi comanda / borrador"
              id="comanda-drawer-btn"
            >
              <ShoppingBag className="w-5 h-5 text-amber-400/90 group-hover:scale-110 transition-transform" />
              {comandaCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {comandaCount}
                </span>
              )}
            </button>

            {/* Table Reservation Button */}
            <button
              onClick={onOpenReservation}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-400 text-zinc-950 font-semibold text-sm shadow-lg shadow-amber-600/20 hover:shadow-amber-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="header-reserve-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservar Mesa</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-200 hover:text-amber-400"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950/98 border-b border-amber-500/20 px-6 py-6 mt-3 space-y-4 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-800">
            <span className={`w-2.5 h-2.5 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span className="text-xs text-zinc-300 font-medium">
              {isOpenNow ? 'Abierto hoy de 18:00h a 03:00h' : 'Cerrado temporalmente - Abre a las 18:00h'}
            </span>
          </div>

          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-left text-base font-medium py-2 transition-colors ${
                  activeSection === link.id ? 'text-amber-400 font-semibold pl-2 border-l-2 border-amber-400' : 'text-zinc-300 hover:text-amber-300'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-zinc-950 font-bold text-sm shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservar Mesa / Zona VIP</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
