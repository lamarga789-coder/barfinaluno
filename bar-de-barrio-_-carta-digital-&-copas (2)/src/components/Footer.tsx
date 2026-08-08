import React from 'react';
import { GlassWater, MapPin, Phone, Mail, Instagram, Shield, Cookie, FileText, AlertOctagon, Heart } from 'lucide-react';
import { LegalDocType } from '../types';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onOpenReservation }) => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-amber-500/20 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 to-amber-300 p-[1px] shadow-lg">
                <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center">
                  <GlassWater className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-zinc-100 uppercase block leading-none">
                  EL RINCONCITO
                </span>
                <span className="text-[10px] tracking-[0.2em] text-amber-400/90 uppercase font-medium block mt-0.5">
                  BAR DE COPAS & CERVECERÍA DE BARRIO
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Tu bar de copas y cervecería del barrio. Cañas bien tiradas con tapa de regalo, combinados con las mejores marcas, fútbol en directo y el ambiente más cercano.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 font-mono">
              <AlertOctagon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Prohibida la venta de alcohol a menores de 18 años (+18).</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif text-sm font-bold text-zinc-100 uppercase tracking-wider text-amber-400">
              Navegación
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#carta" className="hover:text-amber-300 transition-colors">Carta Interactiva de Bebidas</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-amber-300 transition-colors">Galería del Local & Tragos</a>
              </li>
              <li>
                <a href="#ubicacion" className="hover:text-amber-300 transition-colors">Ubicación & Horarios</a>
              </li>
              <li>
                <button onClick={onOpenReservation} className="hover:text-amber-300 transition-colors text-left">
                  Reservar Mesa o Zona VIP
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Documents Column */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif text-sm font-bold text-zinc-100 uppercase tracking-wider text-amber-400">
              Textos Legales & Normativa
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onOpenLegal('aviso-legal')} className="hover:text-amber-300 transition-colors text-left flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Aviso Legal & LSSI-CE</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('privacidad')} className="hover:text-amber-300 transition-colors text-left flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Política de Privacidad</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('cookies')} className="hover:text-amber-300 transition-colors text-left flex items-center gap-1.5">
                  <Cookie className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Política de Cookies</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('consumo-responsable')} className="hover:text-amber-300 transition-colors text-left flex items-center gap-1.5">
                  <AlertOctagon className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Consumo Responsable (+18)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif text-sm font-bold text-zinc-100 uppercase tracking-wider text-amber-400">
              Contacto & Redes
            </h4>
            <div className="space-y-2 text-zinc-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Calle Serrano 42, 28001 Madrid</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+34 912 345 678</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>contacto@nocturnebar.com</span>
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 hover:text-amber-400 transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} NOCTURNE CRAFT BAR S.L. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            <span>Diseño & Coctelería de Autor con</span>
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
