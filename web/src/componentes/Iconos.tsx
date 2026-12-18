import type { ReactNode } from "react";

const TRAZOS: Record<string, ReactNode> = {
  gato: (
    <>
      <path d="M5 9 4.5 3.5 9 6.2M19 9l.5-5.5L15 6.2" />
      <rect x="3.5" y="6" width="17" height="14" rx="6" />
      <circle cx="9.3" cy="12.4" r="1.3" fill="currentColor" />
      <circle cx="14.7" cy="12.4" r="1.3" fill="currentColor" />
      <path d="M11 15.4h2l-1 1.1zM12 16.5v.8" />
    </>
  ),
  pez: (
    <>
      <path d="M3 12c3-4.5 8-5.5 12-3.2L20 6v12l-5-2.8C11 17.5 6 16.5 3 12Z" />
      <circle cx="8" cy="11" r="1" fill="currentColor" />
      <path d="M11.5 9.5c.8 1.6.8 3.4 0 5" />
    </>
  ),
  llama: <path d="M12 21c-4 0-6.5-2.6-6.5-6.2 0-3.6 3-5.6 3.5-9.3 2.6 1.6 3.4 3.7 3.4 5.5 1-.7 1.6-1.9 1.7-3.2 2.4 2 4.4 4.4 4.4 7.1 0 3.5-2.5 6.1-6.5 6.1Zm0 0c-1.7 0-2.8-1.1-2.8-2.6 0-1.6 1.3-2.4 2.8-4.2 1.5 1.8 2.8 2.6 2.8 4.2 0 1.5-1.1 2.6-2.8 2.6Z" />,
  ovillo: (
    <>
      <circle cx="11" cy="12" r="8" />
      <path d="M5 8.5c4 0 9 2.5 12 7M3.5 13c3.5 0 8 1.5 10.5 6M8.5 4.5c3 1.5 6.5 5.5 7.5 12" />
      <path d="M17.5 18.5c1.5 1 3 1.2 3.5.5" />
    </>
  ),
  mano: (
    <>
      <path d="M12 20.5 5 14.2C3.6 12.9 3.5 10.7 4.8 9.4a3 3 0 0 1 4.3 0L12 12.3l2.9-2.9a3 3 0 0 1 4.3 0c1.3 1.3 1.2 3.5-.2 4.8Z" />
      <path d="M8 4.5 9 6M12 3v2M16 4.5 15 6" />
    </>
  ),
  luna: (
    <>
      <path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.4 6.4 0 0 0 10 10Z" />
      <path d="M16 4.5h3l-3 3.5h3" />
    </>
  ),
  huella: (
    <>
      <path d="M7.2 19.5c-1-2-1.7-4.4-1.7-7a6.5 6.5 0 0 1 11-4.7" />
      <path d="M18.3 10.5c.2.7.2 1.4.2 2.2 0 2.3-.4 4.4-1.1 6.3" />
      <path d="M9.4 20.5c-.9-2.2-1.4-4.8-1.4-7.6a4 4 0 0 1 8 0c0 1.8-.2 3.6-.7 5.3" />
      <path d="M12 12.5c0 3.3.6 6 1.6 8" />
    </>
  ),
  calendario: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <rect x="7" y="13" width="3.5" height="3.5" rx=".8" fill="currentColor" stroke="none" />
    </>
  ),
  libro: (
    <>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
      <path d="M12 6.5V20" />
    </>
  ),
  medalla: (
    <>
      <path d="M8 3h8l-2.2 6.5h-3.6Z" />
      <circle cx="12" cy="15" r="5.5" />
      <path d="m12 12.2.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3Z" fill="currentColor" stroke="none" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="13" r="7.5" />
      <path d="M12 9v4.3l2.8 1.7M4.5 5.5 7 3.5M19.5 5.5 17 3.5" />
    </>
  ),
  birrete: (
    <>
      <path d="m2.5 9.5 9.5-5 9.5 5-9.5 5Z" />
      <path d="M6.5 11.8v4c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-4M21.5 9.5v5" />
    </>
  ),
  ok: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m7.8 12.3 2.8 2.8 5.6-6" />
    </>
  ),
  espera: (
    <>
      <path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 4.5 4.5 5.5 4.5 8.5s-4.5 4-4.5 8.5M16.5 3.5c0 4.5-4.5 5.5-4.5 8.5s4.5 4 4.5 8.5" />
    </>
  ),
  candado: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5" />
    </>
  ),
  termometro: (
    <>
      <path d="M14 13.6V5a2 2 0 0 0-4 0v8.6a4 4 0 1 0 4 0Z" />
      <path d="M12 9v7.5M17 6h2.5M17 9.5h2.5" />
    </>
  ),
  ambulancia: (
    <>
      <path d="M2.5 16.5V7.5h11v9M13.5 10.5h4l4 4v2h-2" />
      <path d="M8 9.5v4.5M5.8 11.8h4.4M9.5 16.5h5" />
      <circle cx="7" cy="17.5" r="2" />
      <circle cx="17" cy="17.5" r="2" />
    </>
  ),
  telefono: <path d="M6.5 3.5h3l1.5 4.5-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4.5 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />,
  estetoscopio: (
    <>
      <path d="M6 3.5H5v5a4.5 4.5 0 0 0 9 0v-5h-1" />
      <path d="M9.5 13v1.5a5 5 0 0 0 10 0V12" />
      <circle cx="19.5" cy="10" r="2" />
    </>
  ),
  bus: (
    <>
      <rect x="4" y="3.5" width="16" height="14" rx="3" />
      <path d="M4 11h16M7.5 17.5v2.5M16.5 17.5v2.5" />
      <circle cx="8" cy="14.3" r="1" fill="currentColor" />
      <circle cx="16" cy="14.3" r="1" fill="currentColor" />
    </>
  ),
  alerta: (
    <>
      <path d="M12 3.5 21.5 20h-19Z" />
      <path d="M12 9.5v5" />
      <circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  lupa: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.3 15.3 5.2 5.2M8 10.5h5M10.5 8v5" />
    </>
  ),
  carita: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.3c1.8 2 5.2 2 7 0" />
      <circle cx="9" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="10" r="1" fill="currentColor" />
    </>
  ),
  duda: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 3.8" />
      <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  corazon: <path d="M12 20.5 4.8 13.6A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 7.2 6.2Z" />,
  gota: (
    <>
      <path d="M12 3c3.5 4.4 6 7.7 6 11a6 6 0 0 1-12 0c0-3.3 2.5-6.6 6-11Z" />
      <path d="M9 14.5a3 3 0 0 0 3 3" />
    </>
  ),
  pastilla: (
    <>
      <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)" />
      <path d="m10 8.2 4 7.6" />
    </>
  ),
  diana: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </>
  ),
  balanza: (
    <>
      <path d="M12 3.5v17M7 20.5h10M4.5 7.5h15M6.5 7.5 3.5 14a3 3 0 0 0 6 0Zm11 0-3 6.5a3 3 0 0 0 6 0Z" />
    </>
  ),
  estrella: <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8Z" />,
  corona: (
    <>
      <path d="M4 17.5 3 7.5l5 4 4-6.5 4 6.5 5-4-1 10Z" />
      <path d="M4.5 20.5h15" />
    </>
  ),
  sombrero: (
    <>
      <path d="M7 15.5V6.5c0-1 .8-2 2-2h6c1.2 0 2 1 2 2v9" />
      <path d="M3 15.5h18c0 2-1.5 3-3 3H6c-1.5 0-3-1-3-3ZM7 12h10" />
    </>
  ),
  lazo: (
    <>
      <path d="M12 12 4 7v10Zm0 0 8-5v10Z" />
      <rect x="10" y="10" width="4" height="4" rx="1.2" fill="currentColor" />
    </>
  ),
  lentes: (
    <>
      <rect x="2.5" y="9" width="8" height="6.5" rx="2.5" />
      <rect x="13.5" y="9" width="8" height="6.5" rx="2.5" />
      <path d="M10.5 11.5h3M2.5 10.5 1.5 8M21.5 10.5l1-2.5" />
    </>
  ),
  chalina: (
    <>
      <path d="M4 7c5 3 11 3 16 0v4c-5 3-11 3-16 0Z" />
      <path d="M14 13v8l3-1.5 3 1.5v-9" />
    </>
  ),
  regalo: (
    <>
      <rect x="3.5" y="9" width="17" height="11.5" rx="2" />
      <path d="M3.5 13h17M12 9v11.5M12 9C10 5 6 5 6.5 7.5 7 9 12 9 12 9Zm0 0c2-4 6-4 5.5-1.5C17 9 12 9 12 9Z" />
    </>
  ),
  hospital: (
    <>
      <path d="M3.5 20.5V8l8.5-4.5L20.5 8v12.5" />
      <path d="M12 9v6M9 12h6M2 20.5h20" />
    </>
  ),
  persona: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  celular: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  sin_senal: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M3 3l18 18" />
    </>
  ),
  base_datos: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
    </>
  ),
  jugar: <path d="M7.5 4.5v15l12-7.5Z" fill="currentColor" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6" />
      <circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  cerrar: <path d="M6 6l12 12M18 6 6 18" />,
  sirena: (
    <>
      <path d="M6.5 17.5v-5a5.5 5.5 0 0 1 11 0v5" />
      <path d="M4 20.5h16v-3H4ZM12 3v2M4.5 6 6 7.5M19.5 6 18 7.5" />
    </>
  ),
  susto: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="9" cy="10" r="1.3" />
      <circle cx="15" cy="10" r="1.3" />
      <ellipse cx="12" cy="15.5" rx="2" ry="2.4" />
    </>
  ),
  pena: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 16.5c1.8-2 5.2-2 7 0" />
      <circle cx="9" cy="10.5" r="1" fill="currentColor" />
      <circle cx="15" cy="10.5" r="1" fill="currentColor" />
    </>
  ),
  tablero: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="5" rx="1.5" />
      <rect x="13" y="11" width="8" height="10" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
    </>
  ),
  mas: <path d="M12 5v14M5 12h14" />,
  antena: (
    <>
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
    </>
  ),
  grafico: (
    <>
      <path d="M4 4v16h16" />
      <path d="m7.5 15 3.5-4.5 3 2.5 4.5-6" />
    </>
  ),
  red: (
    <>
      <circle cx="12" cy="5.5" r="2.3" />
      <circle cx="5.5" cy="18" r="2.3" />
      <circle cx="18.5" cy="18" r="2.3" />
      <path d="m11 7.7-4.5 8.2M13 7.7l4.5 8.2M8 18h8" />
    </>
  ),
  intercambio: <path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" />,
  flecha_izq: <path d="M19 12H5m6-6-6 6 6 6" />,
  flecha_der: <path d="M5 12h14m-6-6 6 6-6 6" />,
  retorno: <path d="M5 5v6a3 3 0 0 0 3 3h11m-4-4 4 4-4 4" />,
  pausa: <path d="M8.5 5v14M15.5 5v14" />,
};

export type NombreIcono = keyof typeof TRAZOS;

const DE_EMOJI: Record<string, string> = {
  "💜": "corazon",
  "🐟": "pez",
  "🐱": "gato",
  "⚠️": "alerta",
  "▶": "jugar",
  "✅": "ok",
  "🎓": "birrete",
  "🫆": "huella",
  "🏥": "hospital",
  "🌡️": "termometro",
  "🚑": "ambulancia",
  "🚌": "bus",
  "👩‍⚕️": "estetoscopio",
  "📅": "calendario",
  "👧": "persona",
  "👦": "persona",
  "🔒": "candado",
  "💊": "pastilla",
  "🔥": "llama",
  "⭐": "estrella",
  "👑": "corona",
  "🌙": "luna",
  "✕": "cerrar",
  "📵": "sin_senal",
  "📱": "celular",
  "⛁": "base_datos",
  "🩸": "gota",
  "🎯": "diana",
  "⚖️": "balanza",
  "🥇": "medalla",
  "🎩": "sombrero",
  "🎀": "lazo",
  "🕶️": "lentes",
  "🧣": "chalina",
  "🩺": "estetoscopio",
  "😺": "carita",
  "🙀": "susto",
  "🚨": "sirena",
  "🎁": "regalo",
  "🥺": "pena",
  "🧶": "ovillo",
  "🤲": "mano",
  "⏰": "reloj",
  "⏳": "espera",
  "🏆": "medalla",
  "🙂": "carita",
  "🤷": "duda",
  "🔬": "lupa",
  "📞": "telefono",
  "ℹ️": "info",
  "ℹ": "info",
  "⏸": "pausa",
  "◀": "flecha_izq",
  "×": "cerrar",
  "💻": "tablero",
};

export function Icono({ nombre, className, titulo }: { nombre: string; className?: string; titulo?: string }) {
  const trazo = TRAZOS[nombre] ?? TRAZOS.estrella;
  return (
    <svg
      className={["icono", className].filter(Boolean).join(" ")}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      focusable="false"
    >
      {trazo}
    </svg>
  );
}

export function Pictograma({ de, className, titulo }: { de: string | null | undefined; className?: string; titulo?: string }) {
  const nombre = de ? (DE_EMOJI[de.trim()] ?? DE_EMOJI[de.trim().replace(/\uFE0F/g, "")] ?? (TRAZOS[de] ? de : "estrella")) : "estrella";
  return <Icono nombre={nombre} className={className} titulo={titulo} />;
}

export function sinEmojis(texto: string): string {
  return texto
    .replace(/\s*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{23F0}\u{23F3}\u{2705}]\uFE0F?(\u200D[\u{2600}-\u{27BF}\u{1F300}-\u{1FAFF}]\uFE0F?)?/gu, "")
    .trim();
}
