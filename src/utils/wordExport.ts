import { Document, Packer, Paragraph, HeadingLevel, TextRun, AlignmentType, NumberFormat, LevelFormat } from "docx";
import { saveAs } from "file-saver";
import type { Project } from "@/lib/storage";

export async function exportProjectToWord(project: any) {
    if (!project) return;

    const children: Paragraph[] = [];

    const addHeading = (text: string, level: any = HeadingLevel.HEADING_2) => {
        children.push(new Paragraph({ text, heading: level, spacing: { before: 300, after: 120 } }));
    };

    const addBullet = (text: string) => {
        children.push(new Paragraph({ text, bullet: { level: 0 }, spacing: { after: 60 } }));
    };

    const addNumbered = (text: string, i: number) => {
        children.push(
            new Paragraph({
                children: [
                    new TextRun({ text: `${i}. `, bold: true }),
                    new TextRun({ text: text })
                ],
                spacing: { before: 100, after: 100 }
            })
        );
    };

    const addInfoSection = (label: string, value: string) => {
        if (value) {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: label + ": ", bold: true }),
                        new TextRun({ text: value }),
                    ],
                    spacing: { after: 120 },
                })
            );
        }
    };

    // Header (TÍTULO)
    children.push(new Paragraph({ text: "PROYECTO DIDÁCTICO · NEM", alignment: AlignmentType.CENTER, spacing: { after: 100 } }));
    children.push(
        new Paragraph({
            text: project.titulo || project.title || "Proyecto sin título",
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 },
        })
    );

    addInfoSection("Grado", project.grado ? `${project.grado}°` : "");
    addInfoSection("Nivel", project.nivel);
    addInfoSection("Campos Formativos", project.campos?.join(", "));
    
    // Propósito
    if (project.proposito) {
        addHeading("Propósito del Proyecto");
        children.push(new Paragraph({ text: project.proposito, spacing: { after: 200 } }));
    }

    // Ficha Técnica
    if (project.fichaTecnica) {
        addHeading("Ficha Técnica del Proyecto");
        addHeading("Metodología y Evidencia", HeadingLevel.HEADING_3);
        addBullet(`Metodología Principal: ${project.fichaTecnica.metodologiaPrincipal}`);
        addBullet(`Producto Final: ${project.fichaTecnica.productoFinal}`);
        addBullet(`Evaluación: ${project.fichaTecnica.evaluacion}`);

        if (project.fichaTecnica.narrativaGamificacion) {
            addHeading("Narrativa de Gamificación", HeadingLevel.HEADING_3);
            children.push(new Paragraph({ text: project.fichaTecnica.narrativaGamificacion.contexto, spacing: { after: 100 } }));
            project.fichaTecnica.narrativaGamificacion.roles.forEach(addBullet);
            children.push(new Paragraph({ text: `Mecánicas: ${project.fichaTecnica.narrativaGamificacion.mecanicas}`, spacing: { before: 100, after: 100 } }));
        }
    }

    // Justificación
    if (project.justificacion) {
        addHeading("Justificación Pedagógica");
        children.push(new Paragraph({ text: project.justificacion, spacing: { after: 200 } }));
    }

    // Contextualización
    if (project.contextualizacion) {
        addHeading("Contextualización");
        children.push(new Paragraph({ text: project.contextualizacion, spacing: { after: 200 } }));
    }

    // Problema
    if (project.problema) {
        addHeading("Planteamiento del Problema");
        children.push(new Paragraph({ text: project.problema, spacing: { after: 200 } }));
    }

    // Contenidos y PDA por Campo Formativo
    if (project.contenidosYPDA && project.contenidosYPDA.length > 0) {
        project.contenidosYPDA.forEach((item: any) => {
            addHeading(`Campo Formativo: ${item.campo.toUpperCase()}`);
            addHeading("Contenidos", HeadingLevel.HEADING_3);
            item.contenidos.forEach(addBullet);
            addHeading("Procesos de Desarrollo de Aprendizaje (PDA)", HeadingLevel.HEADING_3);
            item.pda.forEach(addBullet);
        });
    } else {
        if (project.contenidos?.length > 0) {
            addHeading("Contenidos Seleccionados");
            project.contenidos.forEach(addBullet);
        }
        if (project.pda?.length > 0) {
            addHeading("Procesos de Desarrollo de Aprendizaje");
            project.pda.forEach(addBullet);
        }
    }

    // Ejes Articuladores
    if (project.ejes?.length > 0) {
        addHeading("Ejes Articuladores");
        children.push(new Paragraph({ text: project.ejes.join("  •  "), spacing: { after: 200 } }));
    }

    // Metodologías
    if (project.metodologias?.length > 0) {
        addHeading("Metodologías Activas (NEM)");
        project.metodologias.forEach(addBullet);
    }

    // Secuencia Didáctica (Fases)
    if (project.fases && Array.isArray(project.fases)) {
        addHeading("Secuencia de Actividades (2 Semanas)");
        project.fases.forEach((fase: any) => {
            addHeading(`${fase.nombre || "Fase"}  —  ${fase.duracion || ""}`, HeadingLevel.HEADING_3);
            if (fase.actividades && Array.isArray(fase.actividades)) {
                fase.actividades.forEach((activity: string, i: number) => {
                    addNumbered(activity, i + 1);
                });
            }
        });
    }

    // Libros de Texto
    if (project.librosTexto?.length > 0) {
        addHeading("Libros de Texto Gratuitos Sugeridos");
        project.librosTexto.forEach((item: any) => {
            addHeading(item.campo, HeadingLevel.HEADING_3);
            item.libros.forEach(addBullet);
        });
    }

    // Estrategia Nacional
    if (project.estrategiaNacional) {
        addHeading("Estrategia Nacional SEP");
        children.push(new Paragraph({ text: project.estrategiaNacional, spacing: { after: 200 } }));
    }

    // Inclusión
    if (project.inclusion?.length > 0) {
        addHeading("Inclusión y Diversidad");
        project.inclusion.forEach(addBullet);
    }

    // Evaluación
    if (project.evaluacion) {
        addHeading("Evaluación");
        addHeading("Productos Finales", HeadingLevel.HEADING_3);
        if (project.productos) project.productos.forEach(addBullet);
        
        addHeading("Evaluación Formativa", HeadingLevel.HEADING_3);
        children.push(new Paragraph({ text: project.evaluacion.formativa, spacing: { after: 100 } }));
        
        addHeading("Criterios de Evaluación", HeadingLevel.HEADING_3);
        if (project.evaluacion.criterios) project.evaluacion.criterios.forEach(addBullet);
    }

    const doc = new Document({
        sections: [
            {
                children,
            },
        ],
    });

    const blob = await Packer.toBlob(doc);
    const fileName = (project.titulo?.replace(/\s+/g, "_") || "Proyecto") + ".docx";
    saveAs(blob, fileName);
}
