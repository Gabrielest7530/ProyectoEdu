import { PromptInput } from "./types";

export function buildTemplate(input: PromptInput): string {
  return `Actúa como un experto en diseño instruccional y asistente pedagógico especializado en la Nueva Escuela Mexicana.

Quiero que organices y generes la sección de "Ruta de Implementación (Fases/Momentos)" para la planeación de un proyecto de 15 días, siguiendo estrictamente una estructura editorial y metodologías activas (ABP, STEAM, AS, Indagación).

Contenido base del proyecto:
Nivel educativo: ${input.level}
Grado: ${input.grade}
Campo formativo: ${input.campo}
Tema / Proyecto educativo: ${input.proyecto}
Objetivo de aprendizaje: ${input.objective}

🔴 FORMATO EDITORIAL OBLIGATORIO:
Usa íconos para las secciones, listas con viñetas para los sub-pasos y mantén un diseño limpio, escaneable y aplicable en el aula. Mantén EXACTAMENTE este mismo formato para los 15 días del proyecto sin omitir ninguna sección.

Día [Número del día]
## [Emoji representativo] Fase: [Nombre de la fase o momento metodológico NEM]

**Ficha Técnica**
* Propósito: [Propósito específico de esta sesión]
* Estrategia creativa: [Estrategia pedagógica a implementar]
* Evidencia esperada: [Tipo de evidencia o producto parcial que se obtendrá]

**Ruta de Implementación**
1. 🚀 Inicio ([Tiempo aprox. ej. 30 min]):
   * [Acción del docente: motivación y activación de saberes previos]
   * [Acción del alumno]
2. ⚙️ Desarrollo ([Tiempo aprox. ej. 2 horas]):
   * [Paso 1 de la actividad principal]
   * [Paso 2: ¿Cómo interactúan los alumnos y qué hace el docente?]
   * [Paso 3: Trabajo en equipo y autonomía]
3. 🧘 Pausa Activa ([Tiempo aprox. ej. 15 min]):
   * [Instrucción para pausa activa, juego o dinámica]
4. 📝 Cierre ([Tiempo aprox. ej. 45 min]):
   * [Actividad de socialización de resultados]
   * [Retroalimentación y evaluación formativa]

**Desafíos Transversales**
* 📖 Lectura de Comprensión: [Actividad relacionada]
* 🧮 Problemas Matemáticos: [Actividad relacionada]
* 🔗 Continuidad: [Instrucciones precisas para dar seguimiento a la sesión o prepararse para el día siguiente]

Vinculación con Recursos Oficiales: Libro: [Nombre del libro SEP sugerido] | Proyecto: '[Nombre del proyecto sugerido]' | Página: [Rango de páginas]

🟢 INDICACIONES CLAVE:
1. Asegúrate de numerar los pasos de la Ruta de Implementación de forma idéntica, con sus emojis respectivos.
2. Cada paso numerado debe tener puntos subordinados (viñetas con asterisco) que expliquen claramente las acciones del docente y del alumno.
3. El resultado debe estar listo para pegarse directamente en la aplicación sin interpretación adicional. No incluyas textos introductorios, saludos ni conclusiones. Regresa únicamente el desarrollo de los 15 días continuos.
`.trim();
}

