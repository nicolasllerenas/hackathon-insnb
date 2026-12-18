import type { EstadoPaciente } from "@compartido/dominio/estados";

export interface Leccion {
  id: string;
  emo: string;
  titulo: string;
  resumen: string;
  cuerpo: string[];
  premio: number;
}

export const LECCIONES: readonly Leccion[] = [
  {
    id: "que_es",
    emo: "🩸",
    titulo: "¿Qué son los neutrófilos?",
    resumen: "Los soldados de la sangre",
    cuerpo: [
      "Los neutrófilos son los glóbulos blancos que atacan a las bacterias. Son los primeros en llegar cuando entra un microbio.",
      "La quimioterapia mata células que se dividen rápido. Las de la leucemia se dividen rápido, pero las de la médula que fabrican neutrófilos también. Por eso bajan.",
      "Cuando quedan menos de 500 por microlitro se llama <b>neutropenia grave</b>. El niño se siente igual, pero está sin defensas.",
      "Eso es exactamente lo que el michi busca cuando te pide el dedito.",
    ],
    premio: 12,
  },
  {
    id: "fiebre",
    emo: "🌡️",
    titulo: "La fiebre no espera a mañana",
    resumen: "38 °C es una emergencia",
    cuerpo: [
      "Si tu hijo tiene <b>38 °C o más</b> y está en tratamiento, eso es una emergencia oncológica. No es «vamos mañana a ver».",
      "Sin neutrófilos no hay pus, no hay hinchazón, no hay señal. La fiebre puede ser lo único que se vea, y la infección avanza en horas.",
      "El antibiótico debe entrar en la <b>primera hora</b>. Si el hospital está a más de cuatro horas, se empieza antes de viajar, no al llegar.",
      "Nunca le des paracetamol para «bajarla y ver». Esconde la única señal que tienes.",
    ],
    premio: 18,
  },
  {
    id: "mp6",
    emo: "💊",
    titulo: "Las tres reglas de la 6-MP",
    resumen: "Noche, sin leche, siempre igual",
    cuerpo: [
      "<b>1. De noche, no de mañana.</b> Tomarla en la noche mejora los resultados. No es superstición: se midió.",
      "<b>2. Sin leche ni yogur.</b> Los lácteos tienen xantina oxidasa, que destruye parte del medicamento. Una hora antes y una después: solo agua.",
      "<b>3. Siempre igual.</b> Si un día con comida y otro sin, la dosis que llega a la sangre cambia sola.",
      "Tomar menos del 95% de las dosis multiplica por <b>2.7</b> el riesgo de recaída. Son tres pastillas saltadas al mes.",
    ],
    premio: 22,
  },
  {
    id: "ventana",
    emo: "🎯",
    titulo: "La ventana del mantenimiento",
    resumen: "Ni muy alto ni muy bajo",
    cuerpo: [
      "En el mantenimiento el objetivo no es «tener defensas altas». Es mantenerse en una ventana: entre <b>500 y 1500</b>.",
      "Por encima de 1500, la dosis probablemente se quedó corta y la leucemia tiene espacio.",
      "Por debajo de 500, la dosis es tóxica y el niño está desprotegido.",
      "Hoy eso se comprueba con un hemograma al mes. El michi lo convierte en una línea que se ve cada semana.",
    ],
    premio: 20,
  },
  {
    id: "derechos",
    emo: "⚖️",
    titulo: "Lo que la ley les da",
    resumen: "Ley 31041",
    cuerpo: [
      "La <b>Ley 31041</b> reconoce a las familias con un niño con cáncer un subsidio de <b>2 remuneraciones mínimas</b> y licencia laboral de hasta un año.",
      "El SIS cubre el tratamiento completo, incluidos los traslados por referencia.",
      "La mayoría de familias no lo cobra porque nadie se lo explicó.",
      "Pídelo en Servicio Social del hospital. Si te dicen que no existe, insiste: existe.",
    ],
    premio: 25,
  },
  {
    id: "michi",
    emo: "🐱",
    titulo: "Qué mide el michi y qué no",
    resumen: "Orienta, no reemplaza",
    cuerpo: [
      "El michi mira la sangre que pasa por los capilares de tu dedo con una luz verde. Cuenta los huecos que dejan las células blancas al pasar.",
      "Con eso <b>estima</b> cuántas defensas hay. Es un tamizaje: puede decirte «esto no me gusta, vayan», nunca «está todo bien, no vayan».",
      "No mide plaquetas ni hemoglobina, y <b>no reemplaza el hemograma</b>.",
      "Si el michi dice que hay que ir, hay que ir. Si dice que todo va bien pero el niño tiene fiebre, igual hay que ir.",
    ],
    premio: 15,
  },
];

export interface Logro {
  id: string;
  medalla: string;
  titulo: string;
  texto: string;
}

export const LOGROS: readonly Logro[] = [
  { id: "primer", medalla: "🥇", titulo: "Primer dedito", texto: "Hiciste tu primer tamizaje" },
  { id: "racha3", medalla: "🔥", titulo: "Tres seguidos", texto: "3 días sin fallar" },
  { id: "racha7", medalla: "⭐", titulo: "Semana completa", texto: "7 días de racha" },
  { id: "racha30", medalla: "👑", titulo: "Un mes entero", texto: "30 días de racha" },
  { id: "sabio", medalla: "🎓", titulo: "Michi sabio", texto: "Todas las lecciones aprendidas" },
  { id: "cuidador", medalla: "💜", titulo: "Buen cuidador", texto: "Michi con ánimo al tope" },
];

export interface Prenda {
  id: string;
  emoji: string;
  nombre: string;
  precio: number;
}

export const PRENDAS: readonly Prenda[] = [
  { id: "gorro", emoji: "🎩", nombre: "Sombrero", precio: 0 },
  { id: "lazo", emoji: "🎀", nombre: "Lacito", precio: 40 },
  { id: "lentes", emoji: "🕶️", nombre: "Lentes", precio: 60 },
  { id: "bufanda", emoji: "🧣", nombre: "Chalina", precio: 80 },
  { id: "corona", emoji: "👑", nombre: "Corona", precio: 120 },
  { id: "medico", emoji: "🩺", nombre: "Doctor", precio: 150 },
];

export const SENALES_DE_ALARMA = [
  "Fiebre de 38 °C o más",
  "Sangrado de encías o nariz que no para",
  "Moretones nuevos sin golpe",
  "Palidez con cansancio raro",
  "Vómitos que no ceden",
  "Dolor de cabeza fuerte",
  "El michi muestra estado grave o priorizable",
];

export const FRASES_AL_TOCAR = [
  "¡Miau! Me hiciste cosquillas.",
  "Prrr… otra vez, porfa.",
  "Hoy me porté bien, ¿y tú?",
  "¿Ya tomaste tu pastilla de la noche?",
  "Cuando me pones el dedito, cuido tu sangre.",
  "Te estaba esperando 💜",
];

export const TEXTOS_RESULTADO: Record<EstadoPaciente, { emblema: string; titulo: string; frase: string; nota: string; conducta: string }> = {
  estable: {
    emblema: "😺",
    titulo: "Todo en orden",
    frase: "El michi no encontró nada raro. Sigan con el calendario de siempre.",
    nota: "Un tamizaje bueno no reemplaza el hemograma del control. Si aparece fiebre de 38 °C, esto ya no vale: hay que ir igual.",
    conducta: "Basta con el recordatorio de audio.",
  },
  grave: {
    emblema: "🙀",
    titulo: "Hay que avisar hoy",
    frase: "El michi vio menos defensas de las esperadas. Se abrió una teleconsulta con el médico asignado.",
    nota: "No es una emergencia todavía, pero no espera a mañana. El hematólogo del INSN va a responder hoy mismo.",
    conducta: "Teleconsulta con el médico asignado.",
  },
  priorizable: {
    emblema: "🚨",
    titulo: "Atención prioritaria",
    frase: "El michi vio muy pocas defensas. El INSN ya fue avisado y va a llamar.",
    nota: "Si además hay fiebre de 38 °C o más, vayan a emergencias ahora mismo, sin esperar la llamada. El antibiótico debe entrar en la primera hora.",
    conducta: "Teleconsulta con opción de ingreso por emergencia.",
  },
};

export const ACCESORIOS: Record<string, string> = {
  gorro:
    '<rect x="120" y="18" width="60" height="48" rx="6" fill="#2A1747"/><rect x="120" y="48" width="60" height="10" fill="#34D399"/><ellipse cx="150" cy="66" rx="46" ry="9" fill="#2A1747"/><path d="M128 26 v16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>',
  lazo: '<g transform="rotate(-18 196 76)"><path d="M196 76 L174 62 L174 90 Z" fill="#FF6BB5" stroke="#2A1747" stroke-width="3.5" stroke-linejoin="round"/><path d="M196 76 L218 62 L218 90 Z" fill="#FF6BB5" stroke="#2A1747" stroke-width="3.5" stroke-linejoin="round"/><circle cx="196" cy="76" r="7" fill="#FBBF24" stroke="#2A1747" stroke-width="3"/></g>',
  lentes:
    '<circle cx="124" cy="126" r="21" fill="#22D3EE" fill-opacity=".22" stroke="#2A1747" stroke-width="5"/><circle cx="176" cy="126" r="21" fill="#22D3EE" fill-opacity=".22" stroke="#2A1747" stroke-width="5"/><path d="M145 124 Q150 119 155 124" fill="none" stroke="#2A1747" stroke-width="4.5" stroke-linecap="round"/><path d="M110 114 q6 -6 13 -6 M162 114 q6 -6 13 -6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>',
  corona:
    '<path d="M118 70 L114 30 L134 50 L150 22 L166 50 L186 30 L182 70 Z" fill="#FBBF24" stroke="#2A1747" stroke-width="4" stroke-linejoin="round"/><circle cx="150" cy="52" r="6" fill="#FF6BB5" stroke="#2A1747" stroke-width="2.5"/><circle cx="128" cy="60" r="3.5" fill="#22D3EE"/><circle cx="172" cy="60" r="3.5" fill="#22D3EE"/>',
  bufanda:
    '<path d="M104 178 Q150 202 196 178 L198 196 Q150 220 102 196 Z" fill="#FF6BB5" stroke="#2A1747" stroke-width="3.5" stroke-linejoin="round"/><path d="M116 190 v18 M134 196 v14 M168 196 v14 M186 190 v16" stroke="#2A1747" stroke-width="2" opacity=".35"/><path d="M174 202 L186 248 L166 246 L160 206 Z" fill="#FF6BB5" stroke="#2A1747" stroke-width="3.5" stroke-linejoin="round"/>',
  medico:
    '<path d="M120 192 C116 226 134 238 150 238 C166 238 184 226 180 192" fill="none" stroke="#2A1747" stroke-width="4.5" stroke-linecap="round"/><path d="M150 238 L150 250" stroke="#2A1747" stroke-width="4.5" stroke-linecap="round"/><circle cx="150" cy="258" r="9" fill="#F7F4FC" stroke="#2A1747" stroke-width="4"/><circle cx="150" cy="258" r="3" fill="#22D3EE"/>',
};
