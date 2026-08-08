import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveMenu } from './components/InteractiveMenu';
import { Gallery } from './components/Gallery';
import { LocationAndHours } from './components/LocationAndHours';
import { Footer } from './components/Footer';
import { ComandaDrawer } from './components/ComandaDrawer';
import { ReservationModal } from './components/ReservationModal';
import { LegalModal } from './components/LegalModal';
import { CookieBanner } from './components/CookieBanner';
import { CocktailItem, LegalDocType } from './types';

export default function App() {
  const [comandaItems, setComandaItems] = useState<CocktailItem[]>([]);
  const [comandaQuantities, setComandaQuantities] = useState<Record<string, number>>({});
  
  // Modals & Drawers
  const [isComandaOpen, setIsComandaOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>('aviso-legal');
  const [activeSection, setActiveSection] = useState('carta');

  // Add cocktail or beverage to comanda draft
  const handleAddToComanda = (item: CocktailItem) => {
    if (!comandaQuantities[item.id]) {
      setComandaItems((prev) => [...prev, item]);
      setComandaQuantities((prev) => ({ ...prev, [item.id]: 1 }));
    } else {
      setComandaQuantities((prev) => ({
        ...prev,
        [item.id]: prev[item.id] + 1
      }));
    }
  };

  const handleUpdateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      setComandaItems((prev) => prev.filter((i) => i.id !== id));
      setComandaQuantities((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    } else {
      setComandaQuantities((prev) => ({ ...prev, [id]: qty }));
    }
  };

  const handleClearComanda = () => {
    setComandaItems([]);
    setComandaQuantities({});
  };

  const handleOpenLegalDoc = (doc: LegalDocType) => {
    setLegalDoc(doc);
    setIsLegalOpen(true);
  };

  const comandaIds = comandaItems.map((i) => i.id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased selection:bg-amber-500 selection:text-zinc-950">
      {/* Top Fixed Navbar */}
      <Navbar
        onOpenComanda={() => setIsComandaOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
        comandaCount={comandaItems.length}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onExploreMenu={() => {
            const el = document.getElementById('carta');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        <InteractiveMenu
          onAddToComanda={handleAddToComanda}
          comandaIds={comandaIds}
        />

        <Gallery />

        <LocationAndHours
          onOpenReservation={() => setIsReservationOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={handleOpenLegalDoc}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Drawers & Modals */}
      <ComandaDrawer
        isOpen={isComandaOpen}
        onClose={() => setIsComandaOpen(false)}
        items={comandaItems}
        quantities={comandaQuantities}
        onUpdateQuantity={handleUpdateQuantity}
        onClearComanda={handleClearComanda}
        onOpenReservation={() => {
          setIsComandaOpen(false);
          setIsReservationOpen(true);
        }}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <LegalModal
        isOpen={isLegalOpen}
        onClose={() => setIsLegalOpen(false)}
        defaultDoc={legalDoc}
      />

      <CookieBanner
        onOpenLegalDoc={(doc) => handleOpenLegalDoc(doc as LegalDocType)}
      />
    </div>
  );
}
