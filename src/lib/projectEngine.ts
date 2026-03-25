// Motor de Generación de Proyectos - "El Cerebro de la App"
// Este archivo procesa lo que el docente elige y construye el proyecto usando la base de datos pedagógica.

import * as data from "./pedagogicData";

export interface ProjectParams {
    nivel: string;
    grado: string;
    selectedCampos: string[];
    problema: string;
    contexto: string;
    selectedRecursos: string[];
    selectedCaracteristicas: string[];
    selectedMetodologias: string[];
}

// --------------------
// 1. Detector de Temas
// --------------------
function detectarTematica(problema: string): string {
    const lower = (problema || "").toLowerCase();
    if (/contamin|basura|desech|residuo|plástico/.test(lower)) return "contaminacion";
    if (/agua|río|arroyo|sequía|inundac/.test(lower)) return "agua";
    if (/aliment|nutri|comida|hambre|obesidad|huerto|desnutri/.test(lower)) return "alimentacion";
    if (/violen|bully|acoso|conflicto|paz|conviven/.test(lower)) return "violencia";
    if (/salud|enferm|higiene|vacun|prevenc|doctor/.test(lower)) return "salud";
    if (/cultur|tradici|lengua|costumbre|identidad|patrimonio|indígen/.test(lower)) return "cultura";
    if (/tecnolog|digital|internet|celular|pantalla|red/.test(lower)) return "tecnologia";
    return "default";
}

// --------------------
// 2. Generador de Títulos
// --------------------
function generarTitulo(tematica: string, camposCount: number): string {
    const titulos = data.titulosPorProblematica[tematica] || data.titulosPorProblematica.default;
    const idx = camposCount > 2 ? 2 : camposCount > 1 ? 1 : 0;
    return titulos[idx % titulos.length];
}

// --------------------
// 3. Justificación Pedagógica
// --------------------
function generarJustificacion(params: any): string {
    const { problema, campos, nivel, grado, contexto, caracteristicas } = params;

    const gradoText = grado ? `${grado}° grado de ${nivel || "primaria"}` : nivel || "educación básica";
    const camposText = campos.length > 0 ? campos.join(", ") : "los campos formativos";
    const contextoText = contexto ? `contexto ${contexto.toLowerCase()}` : "contexto comunitario";
    const caracText = (caracteristicas && caracteristicas.length > 0) ? `, atendiendo características como ${caracteristicas.join(", ").toLowerCase()}` : "";

    return `Este proyecto surge de la necesidad identificada en ${gradoText}: "${problema || "una problemática comunitaria relevante"}". Se articula desde ${camposText} para ofrecer una experiencia educativa integral en un ${contextoText}${caracText}. Desde la perspectiva de la Nueva Escuela Mexicana, se busca que los estudiantes sean agentes de transformación de su realidad, vinculando los aprendizajes escolares con las necesidades reales de su comunidad.`;
}

// --------------------
// 4. Generador de Fases y Actividades Creativas
// --------------------
const ltgDatabase: Record<string, any[]> = {
    contaminacion: [
        { libro: "Proyectos Comunitarios", proyecto: "¡Cuidamos el agua en nuestra comunidad!", pagina: "45-52" },
        { libro: "Proyectos del Aula", proyecto: "Guardianes de la naturaleza", pagina: "22-30" },
        { libro: "Nuestros Saberes", proyecto: "Residuos y reciclaje", pagina: "110-115" }
    ],
    agua: [
        { libro: "Proyectos del Aula", proyecto: "¿A dónde va el agua?", pagina: "88-95" },
        { libro: "Proyectos Escolares", proyecto: "Comunidad por el agua", pagina: "34-40" }
    ],
    alimentacion: [
        { libro: "Proyectos Comunitarios", proyecto: "Comer bien, vivir mejor", pagina: "12-18" },
        { libro: "Múltiples Lenguajes", proyecto: "Delicias de mi tierra", pagina: "56-60" }
    ],
    violencia: [
        { libro: "Proyectos Escolares", proyecto: "Círculos de paz", pagina: "154-162" },
        { libro: "Proyectos del Aula", proyecto: "Respeto y convivencia", pagina: "40-48" }
    ],
    salud: [
        { libro: "Nuestros Saberes", proyecto: "Higiene y prevención", pagina: "70-75" },
        { libro: "Proyectos del Aula", proyecto: "Mi cuerpo sano", pagina: "10-18" }
    ],
    cultura: [
        { libro: "Múltiples Lenguajes", proyecto: "Mitos y leyendas", pagina: "20-25" },
        { libro: "Proyectos Comunitarios", proyecto: "Nuestras raíces", pagina: "90-98" }
    ],
    tecnologia: [
        { libro: "Proyectos Escolares", proyecto: "Mundo digital", pagina: "130-140" },
        { libro: "Nuestros Saberes", proyecto: "Máquinas e invenciones", pagina: "45-50" }
    ],
    default: [
        { libro: "Proyectos Comunitarios", proyecto: "Mi comunidad activa", pagina: "10-20" }
    ]
};

function generarFases(problema: string, metodologia: string) {
    const tematica = detectarTematica(problema);
    const ltgOptions = ltgDatabase[tematica] || ltgDatabase.default;

    const obtenerLTG = (index: number) => {
        const item = ltgOptions[index % ltgOptions.length];
        return `Vinculación con Recursos Oficiales:\nLibro: ${item.libro}\nProyecto: '${item.proyecto}'\nPágina: ${item.pagina}`;
    };

    const crearDia = (numero: number, fase: string, propósito: string, actividadGeneral: string, estrategia: string, evidencia: string) => {
        return `Día ${numero}

Fase: ${fase}
Propósito: ${propósito}
Estrategia creativa: ${estrategia}
Evidencia esperada: ${evidencia}

**Ruta de Implementación**
1. 🚀 Inicio (30 min): El docente preparará el ambiente del aula para el tema de ${tematica}. Explicará el propósito de la fase pedagógica ("${fase}"). Solicitará a los estudiantes formar un círculo y lanzará una pregunta detonadora sobre ${actividadGeneral.toLowerCase()} para activar sus saberes previos.
2. ⚙️ Desarrollo (2 horas): Implementación de la actividad principal (${actividadGeneral}). El docente organizará a los estudiantes utilizando la estrategia de ${estrategia.toLowerCase()}, supervisando el trabajo en cada equipo. Los alumnos llevarán a cabo la tarea de forma autónoma, elaborando borradores, investigando o ejecutando la dinámica planificada para acercarse a la evidencia solicitada.
3. 🧘 Pausa Activa (15 min): El docente pausará la sesión e invitará a realizar estiramientos o un juego breve de integración para mantener la concentración.
4. 📝 Cierre (45 min): Socialización de la ${evidencia.toLowerCase()}. El docente pedirá a representantes de cada equipo que compartan sus logros o productos parciales frente a la clase, mientras que el resto del grupo y el docente brindan retroalimentación formativa y constructiva.

**Desafíos Transversales**
📖 Lectura de Comprensión: Lectura guiada por el docente sobre un texto local relacionado al problema.
🧮 Problemas Matemáticos: Estimación de tiempos o uso de materiales para las actividades del equipo.

🔗 Continuidad: El docente solicitará a los estudiantes guardar el material en sus portafolios de evidencias y pensar en dudas sobre la clase para la siguiente sesión.
${obtenerLTG(numero)}`;
    };

    if (metodologia.includes("Aprendizaje-Servicio") || metodologia === "AS" || metodologia === "Aprendizaje-Servicio (ApS)") {
        const fasesAS = [
            "Punto de partida",
            "Lo que sé y lo que quiero saber",
            "Organicemos las actividades",
            "Creatividad en marcha (Acción)",
            "Compartamos y evaluamos lo aprendido"
        ];

        return [
            { nombre: fasesAS[0], duracion: "2 días", actividades: [ crearDia(1, fasesAS[0], "Identificar la problemática real.", `Exploración y diálogo reflexivo sobre "${problema}" y su impacto inmediato.`, "Círculo de diálogo con generadoras.", "Mapa mental."), crearDia(2, fasesAS[0], "Sensibilización.", "Recorrido por la zona escolar para documentar el entorno.", "Safari fotográfico.", "Evidencias visuales.") ] },
            { nombre: fasesAS[1], duracion: "2 días", actividades: [ crearDia(3, fasesAS[1], "Recuperar saberes previos.", "Búsqueda y análisis de información bibliográfica sencilla.", "Laboratorio de curiosidad.", "Cuestionario de saberes."), crearDia(4, fasesAS[1], "Definir objetivos.", "Plenaria sobre el alcance del servicio a ofrecer.", "Lluvia de metas.", "Cronograma preliminar.") ] },
            { nombre: fasesAS[2], duracion: "2 días", actividades: [ crearDia(5, fasesAS[2], "Planificar acciones comunitarias.", "Distribución de roles y comisiones dentro del grupo.", "Roles cooperativos.", "Organigrama de trabajo."), crearDia(6, fasesAS[2], "Gestionar recursos.", "Colecta y preparación de los insumos necesarios.", "Gestión de apoyos o permisos.", "Lista de cotejo y materiales.") ] },
            { nombre: fasesAS[3], duracion: "2 días", actividades: [ crearDia(7, fasesAS[3], "Ejecución del servicio.", "Implementación directa de las acciones en la comunidad escolar o local.", "Intervención activa guiada.", "Diario de campo de los alumnos."), crearDia(8, fasesAS[3], "Ajuste y mejora del servicio.", "Evaluación parcial de la intervención en curso.", "Taller de mejora continua y reflexión.", "Registro grupal de ajustes.") ] },
            { nombre: fasesAS[4], duracion: "2 días", actividades: [ crearDia(9, fasesAS[4], "Socialización de resultados.", "Presentación del impacto del servicio logrado a la escuela.", "Feria de resultados en el patio o salón.", "Memoria técnica o mural expositivo."), crearDia(10, fasesAS[4], "Evaluación final y cierre.", "Diligenciamiento de rúbricas y metacognición personal.", "Metacognición guiada.", "Rúbrica reflexiva completada.") ] }
        ];
    } else if (metodologia.includes("STEAM") || metodologia.includes("Indagación")) {
        const fasesSTEAM = [
            "Fase 1: Saberes previos",
            "Fase 2: Diseño de investigación",
            "Fase 3: Organizar respuestas",
            "Fase 4: Presentación de resultados",
            "Fase 5: Metacognición"
        ];
        return [
            { nombre: fasesSTEAM[0], duracion: "2 días", actividades: [ crearDia(1, fasesSTEAM[0], "Introducir problemática STEM.", "Dinámica de acercamiento científico.", "Reto inicial colaborativo.", "Registro de saberes previos."), crearDia(2, fasesSTEAM[0], "Construir preguntas de indagación.", "Tormenta de ideas para formular hipótesis o dudas.", "Lluvia de preguntas científicas.", "Muro de dudas del grupo.") ] },
            { nombre: fasesSTEAM[1], duracion: "3 días", actividades: [ crearDia(3, fasesSTEAM[1], "Diseñar ruta de experimentación.", "Planificación metodológica del experimento o investigación.", "Mapas de procesos visuales.", "Esquema metodológico físico."), crearDia(4, fasesSTEAM[1], "Búsqueda de respuestas empíricas.", "Primeras pruebas, prototipos o lectura de datos.", "Laboratorio activo en el aula.", "Bitácora experimental inicial."), crearDia(5, fasesSTEAM[1], "Validación de variables.", "Rediseño y validación de las primeras pruebas.", "Evaluación entre pares (coevaluación).", "Reporte de variables o esquema.") ] },
            { nombre: fasesSTEAM[2], duracion: "2 días", actividades: [ crearDia(6, fasesSTEAM[2], "Estructurar los datos obtenidos.", "Construcción del prototipo o documento final con respuestas.", "Estación creativa de ensamble.", "Prototipo Beta o Borrador."), crearDia(7, fasesSTEAM[2], "Interpretación y análisis.", "Interpretación de los resultados contra las preguntas originales.", "Foro analítico guiado.", "Gráficas de impacto o conclusiones.") ] },
            { nombre: fasesSTEAM[3], duracion: "2 días", actividades: [ crearDia(8, fasesSTEAM[3], "Aplicación y simulador.", "Puesta a prueba práctica de las soluciones ideadas.", "Simulador de escenario real.", "Evidencia de la función del prototipo."), crearDia(9, fasesSTEAM[3], "Demostración escolar.", "Exposición de los prototipos ante la clase o escuela.", "Mini Expo-Ciencias áulica.", "Prototipo final presentado.") ] },
            { nombre: fasesSTEAM[4], duracion: "1 día", actividades: [ crearDia(10, fasesSTEAM[4], "Reflexión del proceso investigativo.", "Análisis de las metas logradas y lo que se puede mejorar.", "Círculo de reflexión científica.", "Autoevaluación STEAM escrita.") ] }
        ];
    } else if (metodologia.includes("Problemas") || metodologia.includes("ABPr")) {
        const fasesABPr = ["Presentemos", "Recolectemos", "Formulemos el problema", "Organicemos la experiencia", "Vivamos la experiencia", "Resultados y análisis"];
        return [
            { nombre: fasesABPr[0], duracion: "1 día", actividades: [ crearDia(1, fasesABPr[0], "Generar disonancia cognitiva.", "Presentación dramatizada o visual del escenario del problema.", "Role-play del desafío.", "Narrativa escrita del problema.") ] },
            { nombre: fasesABPr[1], duracion: "2 días", actividades: [ crearDia(2, fasesABPr[1], "Investigar contexto del problema.", "Recolección de datos mediante entrevistas o encuestas cortas.", "Entrevistas comunitarias.", "Cédula de entrevista completada."), crearDia(3, fasesABPr[1], "Apropiar saberes e información.", "Lectura, investigación e intercambio en mesas de discusión.", "Mesa redonda grupal.", "Matriz de hallazgos compartida.") ] },
            { nombre: fasesABPr[2], duracion: "1 día", actividades: [ crearDia(4, fasesABPr[2], "Acuñar y definir el problema real.", "Estructuración y delimitación de las causas usando esquemas.", "Esquema causal colectivo.", "Árbol de problemas en rotafolio.") ] },
            { nombre: fasesABPr[3], duracion: "2 días", actividades: [ crearDia(5, fasesABPr[3], "Diseñar ruta de solución.", "Organización estructural de tareas y pasos a seguir por equipo.", "Planeación en pizarrón.", "Cronograma de la solución."), crearDia(6, fasesABPr[3], "Asignación de gestión y recursos.", "Inventario de materiales necesarios y responsables de conseguirlos.", "Gestión viable de insumos.", "Inventario y asignación de tareas.") ] },
            { nombre: fasesABPr[4], duracion: "2 días", actividades: [ crearDia(7, fasesABPr[4], "Implementar la solución diseñada.", "Desarrollo de las actividades prácticas en respuesta al problema.", "Laboratorio vivo o taller práctico.", "Evidencias físicas o fotos de la acción."), crearDia(8, fasesABPr[4], "Monitoreo de la experiencia.", "Seguimiento y evaluación formativa de cómo avanza la solución.", "Bitácora viva de observación.", "Registro de acciones en cuaderno.") ] },
            { nombre: fasesABPr[5], duracion: "2 días", actividades: [ crearDia(9, fasesABPr[5], "Socializar hallazgos del ABP.", "Integración final de la solución para ser presentada ante el grupo.", "Panel resolutivo.", "Reporte integrador."), crearDia(10, fasesABPr[5], "Analizar el impacto educativo.", "Evaluación profunda del impacto que tuvo el problema en el aprendizaje.", "Evaluación 360 grados.", "Rúbrica reflexiva completada.") ] }
        ];
    } else {
        // Enfoque clásico NEM Comunitario (3 Fases) o ABP
        const fasesABP = ["Fase 1: Planeación", "Fase 2: Acción", "Fase 3: Intervención"];
        return [
            {
                nombre: fasesABP[0], // Identificamos, Recuperamos, Planificamos
                duracion: "3 días",
                actividades: [
                    crearDia(1, fasesABP[0] + " - Identificamos", "Reconocer necesidad comunitaria.", "Lanzamiento del desafío colaborativo en torno a '" + problema + "'.", "Gamificación de inicio.", "Contrato de compromiso firmado por el equipo."),
                    crearDia(2, fasesABP[0] + " - Recuperamos", "Activar saberes previos sobre el entorno.", "Vincular los conocimientos informales de los alumnos con el problema estructural.", "Lluvia de ideas y saberes cruzados.", "Mapa conceptual de saberes comunitarios."),
                    crearDia(3, fasesABP[0] + " - Planificamos", "Diseñar cronograma y tareas del proyecto.", "Realización de una asamblea para negociar los pasos a seguir de cara al producto final.", "Asamblea grupal.", "Esquema preliminar del proyecto.")
                ]
            },
            {
                nombre: fasesABP[1], // Nos acercamos, Vamos y volvemos, Reorientamos, Seguimos
                duracion: "4 días",
                actividades: [
                    crearDia(4, fasesABP[1] + " - Nos acercamos", "Indagar en diversas fuentes confiables.", "Recopilación de información técnica, social o escolar usando distintos medios.", "Caza del tesoro bibliográfica o digital.", "Fichaje o resumen de campo conceptual."),
                    crearDia(5, fasesABP[1] + " - Vamos y volvemos", "Elaborar los primeros borradores o maquetas.", "Intentos iniciales de acercamientos hacia el producto o la solución del proyecto.", "Prototipado rápido en equipos.", "Borrador de producto o diseño."),
                    crearDia(6, fasesABP[1] + " - Reorientamos", "Ajustar estrategias y diseños originales.", "Revisión cruzada de los borradores para corregir enfoque (retroalimentación par).", "Clínica colegiada de proyectos.", "Documento de retroalimentación recibida."),
                    crearDia(7, fasesABP[1] + " - Seguimos", "Consolidar las versiones finales del producto.", "Producción final estructurada, incorporando los ajustes sugeridos de los pares.", "Taller de construcción intensiva.", "Producto en su fase final.")
                ]
            },
            {
                nombre: fasesABP[2], // Integramos, Difundimos, Consideramos, Avanzamos
                duracion: "3 días",
                actividades: [
                    crearDia(8, fasesABP[2] + " - Integramos", "Consolidar el aprendizaje del proyecto.", "Ensamblaje y revisión detallada de todos los equipos antes de la muestra.", "Enlace de simulacro de presentación.", "Producto integrador final validado."),
                    crearDia(9, fasesABP[2] + " - Difundimos y Consideramos", "Presentar resultados a la comunidad.", "Exposición estructurada y abierta presencial a padres o pares sobre resultados obtenidos.", "Exposición o muestra comunitaria abierta.", "Registro de impacto y bitácora de opiniones."),
                    crearDia(10, fasesABP[2] + " - Avanzamos", "Evaluar trayecto y cierre del ciclo.", "Espacio de reflexión profunda sobre los límites del proyecto y los retos personales superados.", "Círculo crítico de evaluación final.", "Rúbrica formativa personal.")
                ]
            }
        ];
    }
}

// --------------------
// 5. Función Principal (Motor de Proyectos)
// --------------------
export function generarProyectoDinamico(params: ProjectParams) {
    const {
        nivel,
        grado,
        selectedCampos,
        problema,
        contexto,
        selectedCaracteristicas,
        selectedMetodologias,
    } = params;

    const tematica = detectarTematica(problema);

    const campos = selectedCampos.length > 0 ? selectedCampos : ["Saberes y Pensamiento Científico"];
    const nivelFinal = nivel || "primaria";
    const nivelKey = nivelFinal === "preescolar" || nivelFinal === "secundaria" ? nivelFinal : "primaria";
    const metodologiaActiva = (selectedMetodologias && selectedMetodologias.length > 0) ? selectedMetodologias[0] : "Aprendizaje Basado en Proyectos";

    const contenidosYPDAGenerados = campos.map(c => {
        const listContenidos = data.contenidosPorCampo[c]?.[nivelKey] || [];
        const listPda = data.pdaPorCampo[c]?.[nivelKey] || [];
        const maxItems = Math.min(listContenidos.length, listPda.length, 5);
        return {
            campo: c,
            contenidos: listContenidos.slice(0, Math.max(3, maxItems)),
            pda: listPda.slice(0, Math.max(3, maxItems))
        };
    });

    return {
        id: Date.now().toString(),
        titulo: generarTitulo(tematica, campos.length),
        proposito: `Fortalecer aprendizajes relacionados con ${campos.join(" y ")} a través de la intervención en ${problema}.`,
        justificacion: generarJustificacion({
            problema: problema,
            campos,
            nivel: nivelFinal,
            grado,
            contexto,
            caracteristicas: selectedCaracteristicas,
        }),
        contextualizacion: data.contextosDesc[contexto] || "Contexto escolar diverso.",
        problema: problema || "Problemática detectada.",
        campos,
        metodologias: (selectedMetodologias && selectedMetodologias.length > 0) ? selectedMetodologias : ["Aprendizaje Basado en Proyectos"],
        contenidosYPDA: contenidosYPDAGenerados,
        contenidos: contenidosYPDAGenerados.flatMap(x => x.contenidos),
        pda: contenidosYPDAGenerados.flatMap(x => x.pda),
        ejes: ["Pensamiento Crítico", "Inclusión"],
        fases: generarFases(problema, metodologiaActiva),
        estrategiaNacional: data.estrategiasNacionales[tematica] || data.estrategiasNacionales.default,
        inclusion: ["Actividades diferenciadas agrupando estudiantes con distintos niveles de dominio", "Roles de participación rotativos en equipos de trabajo"],
        productos: ["Mural Comunitario", "Portafolio de Evidencias"],
        evaluacion: {
            formativa: "Observación técnica constante enfocado en la retroalimentación constructiva y dinámica de grupo",
            criterios: ["Participación y disposición activa en clase", "Comprensión conceptual sobre el problema o fenómeno investigado", "Solución Creativa de Problemas e Integración en equipo", "Colaboración respetuosa y seguimiento de roles metodológicos"],
        },
        fecha: new Date().toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" }),
        nivel: nivelFinal,
        grado: grado,
    };
}
