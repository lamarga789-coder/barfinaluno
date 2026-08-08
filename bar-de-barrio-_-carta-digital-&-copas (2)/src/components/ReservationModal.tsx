import React, { useState } from 'react';
import { ReservationFormData } from '../types';
import { Calendar, Clock, Users, MapPin, X, CheckCircle2, Sparkles, User, Mail, Phone, Wine, ArrowRight } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    email: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '21:00',
    guests: 2,
    zone: 'lounge',
    specialRequests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  if (!isOpen) return null;

  const availableTimes = ['18:00', '19:30', '21:00', '22:30', '00:00', '01:30'];

  const zones = [
    {
      id: 'barra',
      name: 'Barra de Mixología',
      description: 'En primera fila frente al bartender y preparación en directo.',
      minSpend: 'Sin consumo mínimo'
    },
    {
      id: 'lounge',
      name: 'Lounge & Sofás Terciopelo',
      description: 'Espacio íntimo con iluminación ambiental cálida.',
      minSpend: 'Sin consumo mínimo'
    },
    {
      id: 'terraza',
      name: 'Terraza Climatizada',
      description: 'Ambiente exterior rodeado de vegetación natural.',
      minSpend: 'Sin consumo mínimo'
    },
    {
      id: 'vip',
      name: 'Reservado VIP Velvet',
      description: 'Atención personalizada, sofá exclusivo y botella de bienvenida.',
      minSpend: 'Consumo mín. 120€'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = 'NCT-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmationCode(randomCode);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col my-auto">
        {/* Header */}
        <div className="p-6 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-zinc-100">Reservar Mesa / Zona VIP</h3>
              <p className="text-xs text-amber-400/90">Confirmación inmediata sin costes de gestión</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {isSubmitted ? (
            /* Confirmation Receipt */
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                  ¡Reserva Confirmada!
                </span>
                <h4 className="font-serif text-2xl font-bold text-zinc-100">
                  Te esperamos en Nocturne
                </h4>
                <p className="text-xs text-zinc-400 max-w-md mx-auto">
                  Hemos enviado un correo de confirmación con la ubicación y recomendaciones de vestimenta a <strong>{formData.email}</strong>.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="max-w-md mx-auto bg-zinc-950 p-5 rounded-2xl border border-zinc-800 text-left space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <span className="text-zinc-500">Código Reserva:</span>
                  <span className="text-amber-400 font-bold">{confirmationCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Titular:</span>
                  <span className="text-zinc-200">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Teléfono:</span>
                  <span className="text-zinc-200">{formData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Fecha & Hora:</span>
                  <span className="text-zinc-200">{formData.date} a las {formData.time}h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Personas:</span>
                  <span className="text-zinc-200">{formData.guests} personas</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Zona Reservada:</span>
                  <span className="text-amber-300 capitalize">{formData.zone}</span>
                </div>
                {formData.specialRequests && (
                  <div className="border-t border-zinc-800 pt-2">
                    <span className="text-zinc-500 block">Notas:</span>
                    <span className="text-zinc-300 italic">{formData.specialRequests}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <a
                  href={`https://wa.me/34600000000?text=${encodeURIComponent(
                    `Hola El Rinconcito, quisiera confirmar mi reserva:\n\n*Código:* ${confirmationCode}\n*Nombre:* ${formData.name}\n*Teléfono:* ${formData.phone}\n*Fecha:* ${formData.date}\n*Hora:* ${formData.time}h\n*Personas:* ${formData.guests}\n*Zona:* ${formData.zone}\n${formData.specialRequests ? `*Notas:* ${formData.specialRequests}` : ''}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50"
                >
                  <Phone className="w-4 h-4" />
                  <span>Enviar por WhatsApp al Bar</span>
                </a>

                <button
                  onClick={handleReset}
                  className="py-3.5 px-6 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>
          ) : (
            /* Reservation Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Data Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-amber-400" /> Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Sofía Martín"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-xs focus:outline-none focus:border-amber-500"
                    id="reserve-input-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-amber-400" /> Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ejemplo@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-xs focus:outline-none focus:border-amber-500"
                    id="reserve-input-email"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-amber-400" /> Teléfono *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+34 600 000 000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-xs focus:outline-none focus:border-amber-500"
                    id="reserve-input-phone"
                  />
                </div>
              </div>

              {/* Date, Time & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Fecha *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-xs focus:outline-none focus:border-amber-500"
                    id="reserve-input-date"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Hora Servicio *
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-xs focus:outline-none focus:border-amber-500"
                    id="reserve-input-time"
                  >
                    {availableTimes.map((t) => (
                      <option key={t} value={t}>{t} h</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Nº de Asistentes *
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-xs focus:outline-none focus:border-amber-500"
                    id="reserve-input-guests"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((num) => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Persona' : 'Personas'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Zone Selection Cards */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-300">
                  Selecciona la Zona Preferida *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {zones.map((z) => {
                    const isSelected = formData.zone === z.id;
                    return (
                      <div
                        key={z.id}
                        onClick={() => setFormData({ ...formData, zone: z.id as any })}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 text-zinc-100 shadow-md'
                            : 'bg-zinc-950 border-zinc-800/80 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold ${isSelected ? 'text-amber-400' : 'text-zinc-200'}`}>
                            {z.name}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                            {z.minSpend}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-1">{z.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Peticiones Especiales / Alergias (Opcional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej. Cumpleaños, alergia a la fruta de la pasión, mesa junto a la ventana..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-xs focus:outline-none focus:border-amber-500"
                  id="reserve-input-requests"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-zinc-950 font-bold text-sm uppercase tracking-wider shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all flex items-center justify-center gap-2"
                  id="submit-reservation-btn"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Confirmar Reserva de Mesa</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
