import React from 'react';
import { CocktailItem } from '../types';
import { ShoppingBag, X, Trash2, Plus, Minus, GlassWater, AlertTriangle, QrCode, Check } from 'lucide-react';

interface ComandaDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  comandaItems: CocktailItem[];
  quantities: Record<string, number>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearComanda: () => void;
}

export const ComandaDrawer: React.FC<ComandaDrawerProps> = ({
  isOpen,
  onClose,
  comandaItems,
  quantities,
  onUpdateQuantity,
  onRemoveItem,
  onClearComanda,
}) => {
  const [qrGenerated, setQrGenerated] = React.useState(false);

  if (!isOpen) return null;

  const totalPrice = comandaItems.reduce((acc, item) => {
    const qty = quantities[item.id] || 1;
    return acc + item.price * qty;
  }, 0);

  // Gather allergens from all selected items
  const allAllergens = Array.from(
    new Set(
      comandaItems.flatMap((item) => item.allergens).filter((a) => a !== 'ninguno')
    )
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-stone-900 border-l border-stone-800 shadow-2xl flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Mi Selección / Comanda</h3>
                <p className="text-[11px] text-stone-400">Borrador para mostrar en mesa o barra</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-stone-950 text-stone-400 hover:text-white border border-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Items Body */}
          <div className="p-6 flex-1 overflow-y-auto space-y-4">
            {comandaItems.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-950 border border-stone-800 flex items-center justify-center mx-auto text-stone-600">
                  <GlassWater className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">Tu comanda está vacía</h4>
                <p className="text-xs text-stone-400 max-w-xs mx-auto">
                  Explora la carta interactiva y añade tus cócteles o tapas preferidos para preparar tu pedido.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {comandaItems.map((item) => {
                  const qty = quantities[item.id] || 1;
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-lg shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                        <p className="text-[11px] text-amber-400 font-serif">{item.price.toFixed(2)}€ / ud</p>
                        {item.abv > 0 && (
                          <span className="text-[10px] text-stone-500">{item.abv}% ABV</span>
                        )}
                      </div>

                      {/* Quantity Buttons */}
                      <div className="flex items-center gap-1.5 bg-stone-900 p-1 rounded-lg border border-stone-800">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 text-stone-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white px-1.5">{qty}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 text-stone-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 text-stone-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}

                {/* Allergen alert if any */}
                {allAllergens.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Alergenos en tu selección: <strong>{allAllergens.join(', ')}</strong>. Notifica a nuestro personal al pedir.
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Drawer Footer & Total */}
          {comandaItems.length > 0 && (
            <div className="p-6 bg-stone-950 border-t border-stone-800 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-stone-400">
                  <span>Subtotal estimado</span>
                  <span>{totalPrice.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-xs text-stone-400">
                  <span>Impuestos (IVA 10%)</span>
                  <span>Incluido</span>
                </div>
                <div className="flex justify-between text-lg font-serif font-bold text-white pt-2 border-t border-stone-800">
                  <span>Total Selección</span>
                  <span className="text-amber-400">{totalPrice.toFixed(2)}€</span>
                </div>
              </div>

              {qrGenerated ? (
                <div className="p-4 rounded-xl bg-stone-900 border border-amber-500/40 text-center space-y-2">
                  <div className="w-24 h-24 bg-white p-2 rounded-lg mx-auto flex items-center justify-center">
                    <QrCode className="w-full h-full text-black" />
                  </div>
                  <p className="text-xs text-amber-400 font-bold">Código de comanda activado</p>
                  <p className="text-[11px] text-stone-400">Muestra la pantalla al camarero para preparar tu pedido inmediatamente.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <a
                    href={`https://wa.me/34600000000?text=${encodeURIComponent(
                      `Hola, quisiera hacer el siguiente pedido:\n\n${comandaItems.map(item => `• ${quantities[item.id] || 1}x ${item.name} (${(item.price * (quantities[item.id] || 1)).toFixed(2)}€)`).join('\n')}\n\n*Total Estimado: ${totalPrice.toFixed(2)}€*`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-lg"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Enviar Pedido por WhatsApp</span>
                  </a>

                  <button
                    onClick={() => setQrGenerated(true)}
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Mostrar Código QR en Barra</span>
                  </button>
                </div>
              )}

              <button
                onClick={onClearComanda}
                className="w-full py-2 text-stone-500 hover:text-stone-300 text-xs text-center transition-colors"
              >
                Vaciar selección
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
