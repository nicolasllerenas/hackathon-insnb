import { useEffect, useRef, useState } from "react";
import { ACCESORIOS } from "./contenido";
import type { Cara } from "./juego";

interface Props {
  cara: Cara;
  gesto: "saltando" | "meneo" | null;
  escaneando: boolean;
  accesorio: string | null;
  nombre: string;
  alTocar: () => void;
}

const TINTA = "#2A1747";
const PELO = "#DCD6E8";
const PELO_SOMBRA = "#B6AECB";
const RAYA = "#8B82A6";
const CREMA = "#F7F4FC";
const ROSA = "#FF6BB5";
const ROSA_OREJA = "#FF9EC7";
const CIAN = "#22D3EE";
const VIOLETA = "#A855F7";

export function Gato({ cara, gesto, escaneando, accesorio, nombre, alTocar }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const pupilaI = useRef<SVGGElement>(null);
  const pupilaD = useRef<SVGGElement>(null);
  const [parpadea, setParpadea] = useState(false);

  useEffect(() => {
    const t = window.setInterval(() => {
      if (Math.random() < 0.55) {
        setParpadea(true);
        window.setTimeout(() => setParpadea(false), 180);
      }
    }, 3400);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const mover = (e: PointerEvent) => {
      const caja = svg.current?.getBoundingClientRect();
      if (!caja?.width) return;
      const cx = caja.left + caja.width / 2;
      const cy = caja.top + caja.height * 0.42;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (caja.width / 2))) * 4;
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (caja.height / 2))) * 3;
      for (const p of [pupilaI.current, pupilaD.current]) if (p) p.style.transform = `translate(${dx}px,${dy}px)`;
    };
    document.addEventListener("pointermove", mover, { passive: true });
    return () => document.removeEventListener("pointermove", mover);
  }, []);

  const clases = ["gato", gesto ?? "", escaneando ? "escaneando" : "", parpadea && cara === "normal" ? "parpadea" : ""].filter(Boolean).join(" ");

  return (
    <button type="button" className="gato-boton" onClick={alTocar} aria-label={`Tocar a ${nombre}`}>
      <svg ref={svg} id="gato" className={clases} viewBox="0 0 300 300" data-cara={cara} aria-hidden="true">
        <defs>
          <pattern id="tramaRosa" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.5" fill={ROSA} />
          </pattern>
          <pattern id="trama" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.1" fill={RAYA} />
          </pattern>
          <clipPath id="recorteCuerpo">
            <path d="M112 182 C96 206 88 246 92 272 Q94 284 112 284 L188 284 Q206 284 208 272 C212 246 204 206 188 182 Z" />
          </clipPath>
          <clipPath id="recorteCabeza">
            <path d="M150 62 C196 62 226 86 228 122 L240 132 L226 140 L234 152 L220 156 C210 178 184 188 150 188 C116 188 90 178 80 156 L66 152 L74 140 L60 132 L72 122 C74 86 104 62 150 62 Z" />
          </clipPath>
        </defs>

        <ellipse className="sombra-gato" cx="150" cy="290" rx="78" ry="7" fill={TINTA} opacity=".22" />

        <g className="cuerpo-g">
          <g className="cola">
            <path d="M198 268 C240 272 262 240 250 206 C244 188 226 186 222 200" fill="none" stroke={TINTA} strokeWidth="26" strokeLinecap="round" />
            <path d="M198 268 C240 272 262 240 250 206 C244 188 226 186 222 200" fill="none" stroke={PELO} strokeWidth="19" strokeLinecap="round" />
            <path d="M236 266 l-6 -16 M252 248 l-15 -8 M256 222 l-16 2 M246 198 l-12 8" stroke={RAYA} strokeWidth="5" strokeLinecap="round" />
          </g>

          <path
            d="M112 182 C96 206 88 246 92 272 Q94 284 112 284 L188 284 Q206 284 208 272 C212 246 204 206 188 182 Z"
            fill={PELO}
            stroke={TINTA}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <g clipPath="url(#recorteCuerpo)">
            <path d="M178 182 C206 210 214 250 206 290 L230 290 L230 182 Z" fill={PELO_SOMBRA} />
            <path d="M178 182 C206 210 214 250 206 290 L230 290 L230 182 Z" fill="url(#trama)" opacity=".55" />
            <ellipse cx="150" cy="246" rx="34" ry="42" fill={CREMA} />
            <path d="M96 216 l16 6 M93 236 l18 4 M206 216 l-16 6 M208 236 l-18 4" stroke={RAYA} strokeWidth="5" strokeLinecap="round" />
          </g>

          <g className="patas">
            <ellipse cx="128" cy="279" rx="17" ry="11" fill={CREMA} stroke={TINTA} strokeWidth="4" />
            <ellipse cx="172" cy="279" rx="17" ry="11" fill={CREMA} stroke={TINTA} strokeWidth="4" />
            <path d="M122 276 v7 M134 276 v7 M166 276 v7 M178 276 v7" stroke={TINTA} strokeWidth="2.5" strokeLinecap="round" />
          </g>

          <path d="M110 186 Q150 204 190 186" fill="none" stroke={VIOLETA} strokeWidth="10" strokeLinecap="round" />
          <path d="M110 186 Q150 204 190 186" fill="none" stroke={TINTA} strokeWidth="2" strokeLinecap="round" opacity=".35" />
          <g className="placa">
            <circle className="cara-placa" cx="150" cy="208" r="14" fill="#FBBF24" stroke={TINTA} strokeWidth="3.5" />
            <path d="M141 212 a9 9 0 0 1 18 0" fill="none" stroke={TINTA} strokeWidth="2" />
            <g className="aguja">
              <path d="M150 212 L150 202" stroke={TINTA} strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <circle cx="150" cy="212" r="2.5" fill={TINTA} />
            <circle className="luz-collar" cx="144" cy="202" r="2.2" fill="#fff" />
          </g>

          <g className="cabeza">
            <g className="oreja-i">
              <path d="M84 112 C78 82 78 52 88 30 C110 42 128 56 138 70 Z" fill={PELO} stroke={TINTA} strokeWidth="4" strokeLinejoin="round" />
              <path d="M94 98 C90 78 91 60 96 46 C109 55 119 64 125 72 Z" fill={ROSA_OREJA} />
            </g>
            <g className="oreja-d">
              <path d="M216 112 C222 82 222 52 212 30 C190 42 172 56 162 70 Z" fill={PELO} stroke={TINTA} strokeWidth="4" strokeLinejoin="round" />
              <path d="M206 98 C210 78 209 60 204 46 C191 55 181 64 175 72 Z" fill={ROSA_OREJA} />
            </g>

            <path
              d="M150 62 C196 62 226 86 228 122 L240 132 L226 140 L234 152 L220 156 C210 178 184 188 150 188 C116 188 90 178 80 156 L66 152 L74 140 L60 132 L72 122 C74 86 104 62 150 62 Z"
              fill={PELO}
              stroke={TINTA}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <g clipPath="url(#recorteCabeza)">
              <path d="M200 70 C236 100 236 160 196 190 L250 190 L250 60 Z" fill={PELO_SOMBRA} />
              <path d="M200 70 C236 100 236 160 196 190 L250 190 L250 60 Z" fill="url(#trama)" opacity=".55" />
            </g>
            <path d="M150 66 v20 M136 68 l4 16 M164 68 l-4 16" stroke={RAYA} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M74 124 l16 3 M76 140 l14 -1 M226 124 l-16 3 M224 140 l-14 -1" stroke={RAYA} strokeWidth="4.5" strokeLinecap="round" />

            <ellipse cx="104" cy="152" rx="13" ry="8" fill="url(#tramaRosa)" />
            <ellipse cx="196" cy="152" rx="13" ry="8" fill="url(#tramaRosa)" />

            <g className="ojo-normal">
              <g className="pupila" ref={pupilaI}>
                <ellipse cx="124" cy="126" rx="15" ry="16" fill={CIAN} stroke={TINTA} strokeWidth="3.5" />
                <ellipse cx="124" cy="127" rx="5" ry="11" fill={TINTA} />
                <circle cx="119" cy="119" r="4.5" fill="#fff" />
                <circle cx="129" cy="133" r="1.8" fill="#fff" opacity=".85" />
              </g>
              <g className="pupila" ref={pupilaD}>
                <ellipse cx="176" cy="126" rx="15" ry="16" fill={CIAN} stroke={TINTA} strokeWidth="3.5" />
                <ellipse cx="176" cy="127" rx="5" ry="11" fill={TINTA} />
                <circle cx="171" cy="119" r="4.5" fill="#fff" />
                <circle cx="181" cy="133" r="1.8" fill="#fff" opacity=".85" />
              </g>
              <g className="parpado">
                <ellipse cx="124" cy="126" rx="17" ry="18" fill={PELO} />
                <ellipse cx="176" cy="126" rx="17" ry="18" fill={PELO} />
                <path d="M108 128 Q124 136 140 128 M160 128 Q176 136 192 128" stroke={TINTA} strokeWidth="4" fill="none" strokeLinecap="round" />
              </g>
            </g>
            <g className="ojo-feliz">
              <path d="M110 130 Q124 112 138 130 M162 130 Q176 112 190 130" stroke={TINTA} strokeWidth="5" fill="none" strokeLinecap="round" />
            </g>
            <g className="ojo-cerrado">
              <path d="M110 126 Q124 136 138 126 M162 126 Q176 136 190 126" stroke={TINTA} strokeWidth="5" fill="none" strokeLinecap="round" />
            </g>
            <g className="ojo-triste">
              <ellipse cx="124" cy="130" rx="12" ry="12" fill={CIAN} stroke={TINTA} strokeWidth="3.5" />
              <ellipse cx="176" cy="130" rx="12" ry="12" fill={CIAN} stroke={TINTA} strokeWidth="3.5" />
              <circle cx="124" cy="132" r="5" fill={TINTA} />
              <circle cx="176" cy="132" r="5" fill={TINTA} />
              <path d="M108 108 L136 114 M192 108 L164 114" stroke={TINTA} strokeWidth="4.5" strokeLinecap="round" />
            </g>
            <g className="ojo-corazon">
              <path d="M124 140 C106 128 108 112 118 112 C122 112 124 116 124 118 C124 116 126 112 130 112 C140 112 142 128 124 140 Z" fill={ROSA} stroke={TINTA} strokeWidth="3" strokeLinejoin="round" />
              <path d="M176 140 C158 128 160 112 170 112 C174 112 176 116 176 118 C176 116 178 112 182 112 C192 112 194 128 176 140 Z" fill={ROSA} stroke={TINTA} strokeWidth="3" strokeLinejoin="round" />
            </g>

            <ellipse cx="139" cy="157" rx="13" ry="10" fill={CREMA} />
            <ellipse cx="161" cy="157" rx="13" ry="10" fill={CREMA} />
            <path d="M143 145 Q150 141 157 145 Q154 151 150 153 Q146 151 143 145 Z" fill={ROSA} stroke={TINTA} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M150 153 v4 M150 157 Q144 164 138 159 M150 157 Q156 164 162 159" stroke={TINTA} strokeWidth="3" fill="none" strokeLinecap="round" />
            <g stroke={TINTA} strokeWidth="2.5" strokeLinecap="round" opacity=".75">
              <path d="M124 154 L84 148 M124 160 L82 162 M126 166 L90 176" />
              <path d="M176 154 L216 148 M176 160 L218 162 M174 166 L210 176" />
            </g>
            <g dangerouslySetInnerHTML={{ __html: accesorio ? (ACCESORIOS[accesorio] ?? "") : "" }} />
          </g>
        </g>
      </svg>
    </button>
  );
}
