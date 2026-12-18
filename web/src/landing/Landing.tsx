import "../estilos/landing.css";
import { Link } from "react-router";
import { Icono } from "../componentes/Iconos";
import { Logo } from "../componentes/Logo";
import { maullido } from "../sonido/sintetizador";

export function Landing() {
  return (
    <div className="portada">
      <div className="cielo" aria-hidden="true" />
      <main className="contenedor-portada">
        <header className="encabezado-portada">
          <button type="button" className="gato-portada" onClick={() => maullido({ tono: 560 + Math.random() * 80 })} aria-label="Tocar al michi">
            <Logo />
          </button>
          <h1>MichiCheck</h1>
          <p className="lema">Un gato de juguete que vive en casa del paciente y avisa al hospital cuando algo cambia.</p>
          <span className="sello">Hackatón Niño San Borja 2026 · Desafío 3 · Ruta Hematológica</span>
        </header>

        <div className="tarjetas-portada">
          <a className="tarjeta-portada nino" href="/michi/">
            <span className="emoji" aria-hidden="true">
              <Icono nombre="gato" />
            </span>
            <h2>Mi michi</h2>
            <span className="quien">Para el niño y su familia, en el celular</span>
            <p>Maúlla cuando toca control. Si el niño le pone el dedo en la nariz, mide sus defensas en un minuto.</p>
            <span className="ir">
              Abrir la app <span aria-hidden="true">→</span>
            </span>
          </a>
          <Link className="tarjeta-portada equipo" to="/insn">
            <span className="emoji" aria-hidden="true">
              <Icono nombre="estetoscopio" />
            </span>
            <h2>Consola clínica</h2>
            <span className="quien">Para Hematología del INSN San Borja</span>
            <p>Los pacientes ordenados por urgencia, con la trayectoria de cada uno, el estado del juguete, la base de datos y la salida al sistema del hospital.</p>
            <span className="ir">
              Abrir la consola <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>

        <div className="acciones-portada">
          <a className="boton" href="/michi/?demo=1">
            <Icono nombre="jugar" /> Demo de la app
          </a>
          <Link className="boton fantasma" to="/insn?demo=1">
            <Icono nombre="jugar" /> Demo de la consola
          </Link>
        </div>

        <p className="nota-portada">
          Las dos se recorren solas si pulsas DEMO, y se pueden pausar en cualquier momento. Conviene subir el volumen: el maullido está sintetizado dentro de la página y no
          es un archivo de audio. Si aceptas el permiso de notificaciones verás además las alertas tal como llegan al celular.
        </p>

        <dl className="cifras">
          <div className="cifra menta">
            <dt>Centros oncológicos pediátricos en el país</dt>
            <dd>10</dd>
          </div>
          <div className="cifra coral">
            <dt>Departamentos que no tienen ninguno</dt>
            <dd>21</dd>
          </div>
          <div className="cifra cian">
            <dt>Sin señal del juguete y el caso se abre</dt>
            <dd>72 h</dd>
          </div>
        </dl>

        <section className="arquitectura-portada" aria-label="Cómo está construido">
          <h2 className="rotulo-portada">Cómo está construido</h2>
          <ul>
            <li>Servicio clínico</li>
            <li>Servicio de dispositivos</li>
            <li>Interoperabilidad HL7 · FHIR</li>
            <li>Investigación</li>
            <li>Análisis óptico</li>
          </ul>
        </section>

        <footer className="pie-portada">
          Esto es un tamizaje: orienta y prioriza. No diagnostica ni reemplaza el hemograma.
          <br />
          Los pacientes que aparecen son ficticios · Apache-2.0
        </footer>
      </main>
    </div>
  );
}
