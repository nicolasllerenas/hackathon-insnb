# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Niños de 3 a 12 años con leucemia linfoblástica aguda en tratamiento ambulatorio (sobre todo la fase de mantenimiento, unos dos años), que usan la app «Mi michi» junto con su papá o mamá. El niño juega con el michi; el cuidador lee y maneja lo clínico: citas, fiebre, señales de alarma y el tamizaje del «dedito». Celular Android de gama media, en casa, muchas veces fuera de Lima.
- Equipo de Hematología Pediátrica del INSN San Borja (médicos y enfermería), que usa la consola clínica en una computadora del hospital para ver quién necesita atención primero, entregar michis, revisar tamizajes y exportar a Galenus o a investigación.

## Product Purpose

MichiCheck acompaña al niño entre un control y otro. La familia tiene un motivo diario para no desengancharse del tratamiento y el hospital recibe una señal antes de que se pierda una cita. Éxito: menos abandono en mantenimiento y una alerta temprana cuando algo cambia (fiebre, tamizaje alterado o silencio del robot).

## Positioning

Es el único compañero de juego para niños con cáncer que cierra el lazo clínico: lo que el niño hace con su michi llega como triaje a la consola del servicio que lo trata. Un robot de compañía (My Special Aflac Duck) no tiene ese lazo; un recordatorio por SMS no engancha al niño.

## Operating Context

- Casa: el michi robot (ESP32-CAM) se conecta por USB a la app y manda latidos; 72 h sin latido = sin contacto.
- Hospital: triaje en tres estados (la fiebre siempre escala y nunca rebaja), cola de atención, ficha del paciente, red nacional de referencia, interoperabilidad HL7 v2.5.1 y FHIR R4 PE Core como resultado preliminar.
- Investigación: consentimiento, asentimiento y códigos seudonimizados para el protocolo del INSN-SB y el HNAL.
- Demos: hackatón, pitch, asesores del INSN y evaluadores. Debe funcionar sin red (IndexedDB) y con `?demo=1`.

## Capabilities and Constraints

- App del niño: cuidar al michi (comer, jugar, mimar, dormir), barras de energía, ánimo y salud, monedas (pescaditos) y racha, agenda de citas y tamizajes, lecciones con premio, señales para llamar al hospital, ropita y logros, estado del robot, vínculo con el hospital por código, tamizaje óptico guiado («dedito»).
- Consola: tablero, cola de atención, entregar michi (enrolar), dispositivos, investigación, red nacional, Galenus/HL7, base de datos; token clínico.
- El tamizaje óptico orienta y prioriza; no diagnostica ni reemplaza el hemograma. Siempre visible como tal.
- Stack existente: Vite, React 19, TanStack Query, Dexie, Zod, PWA. Sin CDN externos (CSP estricta).

## Brand Commitments

- Nombre MichiCheck; «Michi» es la marca del equipo. El personaje es un gato robot; su dibujo actual se puede rehacer con estilo propio.
- Español del Perú, cercano con la familia, preciso con el médico.

## Evidence on Hand

- Pacientes, citas y tamizajes de demostración son ficticios y deben seguir rotulados así.
- Logos del MINSA y del INSN en `entregables/Protocolo_INSNSB/formato_original/logos` (solo para documentos oficiales).
- No hay testimonios, métricas de uso ni resultados clínicos reales: no inventarlos.

## Product Principles

- El niño juega, el adulto decide: lo clínico nunca depende de que el niño entienda.
- Una alerta clínica nunca se esconde detrás del juego.
- Funciona sin red y en un celular modesto.
- La consola muestra primero a quién atender, no estadísticas.

## Accessibility & Inclusion

WCAG 2.2 AA. Lectores no expertos y cuidadores con baja alfabetización en salud; niños que no leen. Objetivos táctiles grandes, `prefers-reduced-motion`, sonido opcional.
