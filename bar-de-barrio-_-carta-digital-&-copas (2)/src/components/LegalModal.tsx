import React, { useState } from 'react';
import { LegalDocType } from '../types';
import { Shield, FileText, Cookie, AlertOctagon, X, Check } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDoc?: LegalDocType;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, defaultDoc = 'aviso-legal' }) => {
  const [activeDoc, setActiveDoc] = useState<LegalDocType>(defaultDoc);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-zinc-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl max-h-[88vh] flex flex-col my-auto">
        {/* Header Tabs */}
        <div className="p-4 sm:p-6 bg-zinc-950 border-b border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto scrollbar-none">
            <button
              onClick={() => setActiveDoc('aviso-legal')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                activeDoc === 'aviso-legal'
                  ? 'bg-amber-500 text-zinc-950 shadow-md'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Aviso Legal</span>
            </button>

            <button
              onClick={() => setActiveDoc('privacidad')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                activeDoc === 'privacidad'
                  ? 'bg-amber-500 text-zinc-950 shadow-md'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Política de Privacidad</span>
            </button>

            <button
              onClick={() => setActiveDoc('cookies')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                activeDoc === 'cookies'
                  ? 'bg-amber-500 text-zinc-950 shadow-md'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <Cookie className="w-3.5 h-3.5" />
              <span>Política de Cookies</span>
            </button>

            <button
              onClick={() => setActiveDoc('consumo-responsable')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                activeDoc === 'consumo-responsable'
                  ? 'bg-amber-500 text-zinc-950 shadow-md'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <AlertOctagon className="w-3.5 h-3.5" />
              <span>Consumo Responsable (+18)</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors self-end sm:self-auto"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Legal Text Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 text-xs sm:text-sm text-zinc-300 space-y-4 leading-relaxed font-sans">
          {activeDoc === 'aviso-legal' && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-amber-400">1. Aviso Legal y Datos Identificativos</h3>
              <p>
                En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), se exponen a continuación los datos identificativos del titular del sitio web:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-zinc-200">
                <li><strong>Denominación Social:</strong> NOCTURNE CRAFT BAR S.L.</li>
                <li><strong>NIF:</strong> B-87654321</li>
                <li><strong>Domicilio Social:</strong> Calle Serrano 42, 28001 Madrid (España)</li>
                <li><strong>Inscripción Mercantil:</strong> Registro Mercantil de Madrid, Tomo 34.120, Folio 85, Hoja M-612.345.</li>
                <li><strong>Teléfono de contacto:</strong> +34 912 345 678</li>
                <li><strong>Correo Electrónico:</strong> contacto@nocturnebar.com</li>
              </ul>

              <h4 className="font-bold text-zinc-100 pt-2">2. Condiciones Generales de Uso</h4>
              <p>
                El acceso y/o uso de este portal atribuye la condición de USUARIO, que acepta, desde dicho acceso y/o uso, las Condiciones Generales de Uso aquí reflejadas. La utilización de la carta interactiva, galería y sistema de reservas online es completamente gratuita.
              </p>

              <h4 className="font-bold text-zinc-100 pt-2">3. Propiedad Intelectual e Industrial</h4>
              <p>
                NOCTURNE CRAFT BAR S.L. es titular de todos los derechos de propiedad intelectual e industrial de su página web, así como de los elementos contenidos en la misma (fotografías de cócteles, recetas exclusivas, textos de la carta, logotipos e identidad visual). Queda expresamente prohibida la reproducción, distribución o comunicación pública con fines comerciales sin autorización expresa.
              </p>
            </div>
          )}

          {activeDoc === 'privacidad' && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-amber-400">Política de Protección de Datos (RGPD)</h3>
              <p>
                En virtud del Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), le informamos del tratamiento de sus datos personales:
              </p>

              <h4 className="font-bold text-zinc-100 pt-2">1. Responsable del Tratamiento</h4>
              <p>NOCTURNE CRAFT BAR S.L. (NIF B-87654321) con domicilio en Calle Serrano 42, 28001 Madrid.</p>

              <h4 className="font-bold text-zinc-100 pt-2">2. Finalidad del Tratamiento</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Gestión y confirmación de reservas de mesas y reservados VIP.</li>
                <li>Gestión de la comanda borrador seleccionada por el usuario.</li>
                <li>Atención a consultas formuladas a través de medios de contacto directo.</li>
              </ul>

              <h4 className="font-bold text-zinc-100 pt-2">3. Legitimación y Conservación</h4>
              <p>
                La base legal es el consentimiento expreso prestado al solicitar una reserva o comanda. Los datos se conservarán durante el tiempo necesario para la prestación del servicio o exigencias legales derivadas.
              </p>

              <h4 className="font-bold text-zinc-100 pt-2">4. Derechos del Usuario</h4>
              <p>
                Usted puede ejercer sus derechos de acceso, rectificación, supresión, limitación y oposición enviando un correo acompañado de copia de su documento de identidad a <strong>privacidad@nocturnebar.com</strong>.
              </p>
            </div>
          )}

          {activeDoc === 'cookies' && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-amber-400">Política de Cookies</h3>
              <p>
                Una cookie es un pequeño archivo de texto que se almacena en su navegador cuando visita nuestra web. Su objetivo es recordar su visita cuando vuelva a navegar por la página y guardar sus selecciones en la carta interactiva.
              </p>

              <h4 className="font-bold text-zinc-100 pt-2">Tipos de Cookies Utilizadas</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Cookies Técnicas (Necesarias):</strong> Garantizan la navegación correcta, la carga fluida de imágenes y el almacenamiento local de las bebidas guardadas en tu comanda.</li>
                <li><strong>Cookies de Personalización:</strong> Permiten recordar el idioma preferido y la aceptación del aviso de edad legal.</li>
                <li><strong>Cookies Analíticas:</strong> Nos permiten medir de forma anónima el tráfico de usuarios en las secciones de la carta y galería.</li>
              </ul>

              <h4 className="font-bold text-zinc-100 pt-2">Cómo Deshabilitar las Cookies en su Navegador</h4>
              <p>
                Puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de las opciones del navegador instalado en su ordenador (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge).
              </p>
            </div>
          )}

          {activeDoc === 'consumo-responsable' && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-amber-400">Compromiso con el Consumo Responsable & +18 Años</h3>
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3">
                <AlertOctagon className="w-8 h-8 text-amber-400 shrink-0" />
                <p className="text-xs text-amber-200 font-semibold">
                  NOCTURNE CRAFT BAR promueve el disfrute consciente y moderado de las bebidas alcohólicas. Prohibida la venta y suministro de alcohol a menores de 18 años.
                </p>
              </div>

              <h4 className="font-bold text-zinc-100 pt-2">1. Cumplimiento de la Legislación Vigente</h4>
              <p>
                De acuerdo con la legislación española (Ley 5/2018 de prevención del consumo de bebidas alcohólicas en menores de edad), nuestro personal solicitará documento de identidad oficial en la entrada del establecimiento o al momento de servir en mesa si existiese cualquier duda sobre la mayoría de edad.
              </p>

              <h4 className="font-bold text-zinc-100 pt-2">2. Pautas de Disfrute Consciente</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Acompaña tus cócteles siempre de agua mineral y nuestros bocados gastronómicos de maridaje.</li>
                <li>Ofrecemos una completa gama de Mocktails 0.0% y bebidas sin alcohol de altísima calidad.</li>
                <li>Disponemos de servicio de taxi y valet parking para garantizar tu retorno seguro a casa.</li>
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider transition-colors"
          >
            Entendido & Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
