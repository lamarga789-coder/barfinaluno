import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, Car, Train, Instagram, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

interface LocationAndHoursProps {
  onOpenReservation: () => void;
}

export const LocationAndHours: React.FC<LocationAndHoursProps> = ({ onOpenReservation }) => {
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      // Open from 18:00 to 03:00
      setIsOpenNow(hour >= 18 || hour < 3);
    };
    checkOpenStatus();
  }, []);

  const scheduleData = [
    { days: 'Lunes a Miércoles', hours: '18:00h - 02:00h', note: 'Coctelería & Afterwork Chill' },
    { days: 'Jueves a Sábado', hours: '18:00h - 03:30h', note: 'Live DJ Sessions & Coctelería de Autor', highlight: true },
    { days: 'Domingos', hours: '17:00h - 01:30h', note: 'Aperitivo Clandestino & Jazz' }
  ];

  return (
    <section id="ubicacion" className="py-20 bg-zinc-950 text-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            <span>Localización Privilegiada & Horarios</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100">
            En el Corazón de la Ciudad
          </h2>
          <p className="text-zinc-400 text-base">
            Ubicados en la zona de mayor elegancia. Ven a disfrutar de una experiencia nocturna única con parking con valet y excelente conexión de transporte.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Schedule & Contact Card (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-900/90 border border-amber-500/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl backdrop-blur-md">
            <div className="space-y-6">
              {/* Live Status Badge */}
              <div
                className={`p-4 rounded-2xl border flex items-center gap-3 ${
                  isOpenNow
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                    : 'bg-zinc-950/80 border-amber-500/20 text-amber-300'
                }`}
              >
                {isOpenNow ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-amber-400 shrink-0" />
                )}
                <div>
                  <h4 className="text-sm font-bold">
                    {isOpenNow ? 'Abierto Ahora Mismo' : 'Cerrado Actualmente'}
                  </h4>
                  <p className="text-xs opacity-80">
                    {isOpenNow ? 'Horario de servicio activo hasta la madrugada' : 'Abre hoy a las 18:00h'}
                  </p>
                </div>
              </div>

              {/* Hours Breakdown */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase font-bold text-amber-400 tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Horarios de Apertura</span>
                </h3>

                <div className="space-y-2.5">
                  {scheduleData.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border transition-all ${
                        item.highlight
                          ? 'bg-amber-500/10 border-amber-500/30'
                          : 'bg-zinc-950/80 border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-zinc-100">
                        <span>{item.days}</span>
                        <span className="text-amber-400 font-mono">{item.hours}</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1">{item.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location & Transport */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs uppercase font-bold text-amber-400 tracking-wider flex items-center gap-2">
                  <Navigation className="w-4 h-4" />
                  <span>Cómo Llegar & Servicios</span>
                </h3>

                <div className="text-xs space-y-2 text-zinc-300">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Dirección:</strong> Calle Serrano 42, Barrio de Salamanca, 28001 Madrid</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Train className="w-4 h-4 text-amber-400 shrink-0" />
                    <span><strong>Metro:</strong> Serrano (L4) / Colón (L4) / Retiro (L2)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-amber-400 shrink-0" />
                    <span><strong>Parking:</strong> Servicio Valet Parking & Aparcamiento Plaza Colón</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Buttons */}
            <div className="pt-6 border-t border-zinc-800 space-y-2.5 mt-6">
              <button
                onClick={onOpenReservation}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20"
                id="location-reserve-btn"
              >
                <Calendar className="w-4 h-4" />
                <span>Reservar Mesa en el Local</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-400" />
                  <span>Google Maps</span>
                </a>

                <a
                  href="tel:+34912345678"
                  className="py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Llamar</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Map Visual Representation (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-900 border border-amber-500/20 rounded-3xl overflow-hidden relative min-h-[420px] shadow-2xl flex flex-col">
            <iframe
              title="Ubicación Nocturne Bar"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.283182813134!2d-3.688820623441865!3d40.424694954 return!2m3!1f0!0f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzI4LjkiTiAzwrA0MScxMS44Ilc!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
              className="w-full h-full min-h-[450px] border-0 filter grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Custom Overlay Card over Map */}
            <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/90 backdrop-blur-md border border-amber-500/30 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl">
              <div>
                <p className="font-serif text-sm font-bold text-zinc-100">NOCTURNE CRAFT BAR</p>
                <p className="text-xs text-zinc-400">Calle Serrano 42 • 28001 Madrid</p>
              </div>
              <a
                href="https://maps.google.com/?q=Calle+Serrano+42+Madrid"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 text-xs font-bold uppercase tracking-wider shrink-0 hover:bg-amber-400 transition-colors"
              >
                Abrir Ruta
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
