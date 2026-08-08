import React, { useState, useEffect } from 'react';
import { CookiePreferences } from '../types';
import { Cookie, ShieldCheck, X, Check, Sliders, Info } from 'lucide-react';

interface CookieBannerProps {
  onOpenLegalDoc: (doc: 'cookies' | 'privacidad') => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenLegalDoc }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: true,
    marketing: false,
    functional: true
  });

  useEffect(() => {
    const saved = localStorage.getItem('nocturne_cookie_consent');
    if (!saved) {
      setIsVisible(true);
    } else {
      try {
        setPreferences(JSON.parse(saved));
      } catch (e) {
        setIsVisible(true);
      }
    }
  }, []);

  const saveConsent = (prefs: CookiePreferences) => {
    const data = { ...prefs, acceptedAt: new Date().toISOString() };
    localStorage.setItem('nocturne_cookie_consent', JSON.stringify(data));
    setPreferences(data);
    setIsVisible(false);
    setShowModal(false);
  };

  const handleAcceptAll = () => {
    saveConsent({
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true
    });
  };

  const handleRejectNonEssential = () => {
    saveConsent({
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false
    });
  };

  if (!isVisible && !showModal) return null;

  return (
    <>
      {/* Bottom Sticky Cookie Banner */}
      {isVisible && !showModal && (
        <div className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-xl z-50 bg-zinc-950/95 border border-amber-500/30 p-5 rounded-2xl shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 shrink-0 mt-1">
              <Cookie className="w-5 h-5" />
            </div>

            <div className="space-y-3 flex-1 text-xs text-zinc-300">
              <div>
                <h4 className="font-serif text-sm font-bold text-zinc-100 flex items-center gap-1.5">
                  Aviso de Cookies & Privacidad
                </h4>
                <p className="mt-1 leading-relaxed text-zinc-400">
                  Utilizamos cookies propias y de terceros para optimizar tu experiencia de navegación, recordar tu selección en la carta y analizar el uso de nuestra web. Consulta nuestra{' '}
                  <button
                    onClick={() => onOpenLegalDoc('cookies')}
                    className="text-amber-400 underline font-semibold hover:text-amber-300"
                  >
                    Política de Cookies
                  </button>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  onClick={handleAcceptAll}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                  id="accept-all-cookies-btn"
                >
                  Aceptar Todas
                </button>

                <button
                  onClick={handleRejectNonEssential}
                  className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-zinc-100 font-semibold text-xs transition-colors"
                  id="reject-cookies-btn"
                >
                  Solo Necesarias
                </button>

                <button
                  onClick={() => setShowModal(true)}
                  className="px-3 py-2 rounded-xl text-zinc-400 hover:text-amber-400 text-xs font-semibold flex items-center gap-1"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Configurar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Configuration Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-zinc-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-6 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif text-lg font-bold text-zinc-100">
                  Configuración de Preferencias de Cookies
                </h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-zinc-300 max-h-[60vh] overflow-y-auto">
              {/* Technical */}
              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-zinc-100">Cookies Necesarias / Técnicas</h4>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Imprescindibles para el correcto funcionamiento de la web, carrito y reservas.
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 px-2 py-1 rounded bg-emerald-950/60 border border-emerald-800">
                  Siempre Activas
                </span>
              </div>

              {/* Analytics */}
              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-zinc-100">Cookies Analíticas</h4>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Nos ayudan a comprender cómo interactúan los usuarios con nuestra carta y fotos.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                </label>
              </div>

              {/* Functional */}
              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-zinc-100">Cookies de Personalización</h4>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Permiten recordar tus preferencias de idioma y tragos marcados en la comanda.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.functional}
                    onChange={(e) => setPreferences({ ...preferences, functional: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                </label>
              </div>

              {/* Marketing */}
              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-zinc-100">Cookies de Marketing</h4>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Utilizadas para ofrecer recomendaciones y eventos de coctelería personalizados.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                </label>
              </div>
            </div>

            <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex items-center justify-end gap-2">
              <button
                onClick={() => saveConsent(preferences)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider shadow-md"
              >
                Guardar Preferencias
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
