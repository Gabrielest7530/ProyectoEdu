import { exportProjectToWord } from "@/utils/wordExport";
import { ArrowLeft, Download, Share2, Edit3, BookOpen, Target, Users, CheckCircle, Lightbulb, GraduationCap, Compass, Crosshair, Library, Gamepad2, FileText, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { exportProjectToPDF } from "@/lib/pdfExport";

interface ProjectPreviewProps {
  project: any;
  onBack: () => void;
}

const ActivityDayCard = ({ text, index }: { text: string, index: number }) => {
  const sections: Record<string, string[]> = {
    info: [],
    ruta: [],
    transversales: [],
    cierre: [],
    recursos: []
  };

  let diaTitle = `Día ${index + 1}`;
  let currentSection = 'info';
  const lines = text.split('\\n');

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) return;
    
    if (line.match(/^Día \d+/)) {
      diaTitle = line;
      return;
    }
    if (line.includes('**Ruta de Implementación**') || line.includes('Implementación paso a paso:')) {
      currentSection = 'ruta';
      return;
    }
    if (line.includes('**Desafíos Transversales**') || line.includes('📖 Lectura de Comprensión') || line.includes('🧮 Problemas Matemáticos')) {
      currentSection = 'transversales';
      if (!line.includes('**Desafíos Transversales**')) sections.transversales.push(line);
      return;
    }
    if (line.includes('🔗 Continuidad:') || line.includes('🏆 Consolidación')) {
      currentSection = 'cierre';
      sections.cierre.push(line);
      return;
    }
    if (line.includes('Vinculación con Recursos Oficiales:')) {
      currentSection = 'recursos';
      return;
    }
    
    sections[currentSection].push(line);
  });

  const formatText = (t: string) => {
    // We can extract emojis and make them badges
    return <span dangerouslySetInnerHTML={{ __html: t.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
      .replace(/(\d+\.\s+🚀 Inicio.*?:|1\.\s+🚀 Inicio.*?:)/g, '<div class="text-primary font-bold text-sm bg-primary/10 px-3 py-1.5 rounded-md inline-block mt-3 mb-1 w-full border border-primary/20">$1</div><div class="block">')
      .replace(/(\d+\.\s+⚙️ Desarrollo.*?:|2\.\s+⚙️ Desarrollo.*?:)/g, '</div><div class="text-amber-600 dark:text-amber-500 font-bold text-sm bg-amber-500/10 px-3 py-1.5 rounded-md inline-block mt-3 mb-1 w-full border border-amber-500/20">$1</div><div class="block">')
      .replace(/(\d+\.\s+🧘 Pausa Activa.*?:|3\.\s+🧘 Pausa Activa.*?:)/g, '</div><div class="text-emerald-600 dark:text-emerald-500 font-bold text-sm bg-emerald-500/10 px-3 py-1.5 rounded-md inline-block mt-3 mb-1 w-full border border-emerald-500/20">$1</div><div class="block">')
      .replace(/(\d+\.\s+📝 Cierre.*?:|4\.\s+📝 Cierre.*?:)/g, '</div><div class="text-purple-600 dark:text-purple-500 font-bold text-sm bg-purple-500/10 px-3 py-1.5 rounded-md inline-block mt-3 mb-1 w-full border border-purple-500/20">$1</div><div class="block">')
    }} />;
  }

  return (
    <Card className="overflow-hidden border-border/50 bg-card shadow-sm mb-4">
      <div className="bg-primary/5 px-4 py-3 border-b border-border/50 flex justify-between items-center">
        <h5 className="font-bold text-primary flex items-center gap-2">
          <Calendar className="h-4 w-4" /> {diaTitle}
        </h5>
      </div>
      <CardContent className="p-4 space-y-5">
        
        {sections.info.length > 0 && (
          <div className="space-y-1 text-sm text-foreground/80 font-medium bg-muted/20 p-3 rounded-lg border border-border/40">
            {sections.info.map((line, i) => (
              <p key={i}>{formatText(line)}</p>
            ))}
          </div>
        )}

        {sections.ruta.length > 0 && (
          <div className="space-y-0">
            <h6 className="text-sm font-bold flex items-center gap-2 text-foreground mb-2">
              <Target className="h-4 w-4 text-primary" /> Ruta de Implementación
            </h6>
            <div className="text-sm space-y-1 text-muted-foreground">
               {sections.ruta.map((line, i) => {
                 // Close the divs that the regex opens
                 // We add a wrapper to allow the regex to structure things nicely
                 const isListItem = line.startsWith('-');
                 return (
                   <div key={i} className={`${isListItem ? 'pl-4 border-l-2 border-border ml-2 py-1' : ''}`}>
                     {formatText(line)}
                   </div>
                 );
               })}
               {/* Close the last open div from the regex replacements */}
               <div dangerouslySetInnerHTML={{ __html: '</div>' }} />
            </div>
          </div>
        )}

        {sections.transversales.length > 0 && (
          <div className="space-y-2">
            <h6 className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Desafíos Transversales
            </h6>
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3 text-sm space-y-1.5 text-muted-foreground">
               {sections.transversales.map((line, i) => {
                 const isHeader = line.includes('📚') || line.includes('🧮');
                 return (
                   <div key={i} className={`${isHeader ? 'font-bold text-foreground mt-2 first:mt-0' : 'pl-3'}`}>
                     {formatText(line)}
                   </div>
                 );
               })}
            </div>
          </div>
        )}

        {sections.cierre.length > 0 && (
          <div className="bg-purple-500/10 rounded-lg p-3 text-sm text-purple-700 dark:text-purple-300 border border-purple-500/20 shadow-inner">
            {sections.cierre.map((line, i) => <p key={i} className="font-semibold">{formatText(line)}</p>)}
          </div>
        )}

        {sections.recursos.length > 0 && (
          <div className="space-y-2 pt-3 border-t border-border/60">
            <h6 className="text-xs font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
              <BookOpen className="h-3 w-3" /> Recursos Oficiales
            </h6>
            <div className="text-xs text-muted-foreground space-y-1 bg-muted/30 p-2 rounded pt-2">
               {sections.recursos.map((line, i) => <p key={i}>{formatText(line)}</p>)}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const SectionCard = ({ icon: Icon, title, color, children }: { icon: any; title: string; color: string; children: React.ReactNode }) => (
  <Card className="overflow-hidden">
    <CardHeader className="pb-3">
      <div className="flex items-center gap-3">
        <div className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg " + color}>
          <Icon className="h-5 w-5" />
        </div>
        <CardTitle className="font-sans text-base font-semibold">{title}</CardTitle>
      </div>
    </CardHeader>
    <CardContent className="pt-0">{children}</CardContent>
  </Card>
);

const ProjectPreview = ({ project, onBack }: ProjectPreviewProps) => {
  return (
    <div className="container max-w-4xl py-8 space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Regresar
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Edit3 className="h-4 w-4" /> Editar
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={() => toast.info("Función disponible próximamente")}>
            <Share2 className="h-4 w-4" /> Compartir
          </Button>
          <Button size="sm" className="gap-2" onClick={() => { exportProjectToPDF(project); toast.success("PDF descargado"); }}>
            <Download className="h-4 w-4" /> Descargar PDF
          </Button>
        </div>
      </div>

      {/* Project Title Card */}
      <Card className="gradient-hero text-primary-foreground overflow-hidden">
        <CardContent className="p-8 space-y-3">
          <Badge className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 border-0">
            Proyecto Didáctico
          </Badge>
          <h1 className="font-display text-2xl font-bold md:text-3xl">{project.titulo}</h1>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.campos.map((c: string) => (
              <span key={c} className="rounded-full bg-primary-foreground/15 px-3 py-1 text-sm">{c}</span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Ficha Técnica */}
      {project.fichaTecnica && (
        <Card className="border-secondary/30 bg-secondary/5 overflow-hidden">
          <CardHeader className="pb-3 border-b border-border/50 bg-secondary/10">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/20 text-secondary-foreground">
                <FileText className="h-5 w-5" />
              </div>
              <CardTitle className="font-sans text-base font-semibold">Ficha Técnica del Proyecto</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Metodología Principal</p>
                  <p className="text-sm font-medium">{project.fichaTecnica.metodologiaPrincipal}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Producto Final / Evidencia</p>
                  <p className="text-sm font-medium">{project.fichaTecnica.productoFinal}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Instrumento de Evaluación</p>
                  <p className="text-sm font-medium">{project.fichaTecnica.evaluacion}</p>
                </div>
              </div>

              <div className="space-y-3 p-4 rounded-lg bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <Gamepad2 className="h-4 w-4" />
                  <p className="text-sm font-bold uppercase tracking-wider">Narrativa de Gamificación</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Contexto:</p>
                  <p className="text-sm">{project.fichaTecnica.narrativaGamificacion.contexto}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Roles Específicos:</p>
                  <ul className="text-sm list-disc list-inside space-y-1 mt-1">
                    {project.fichaTecnica.narrativaGamificacion.roles.map((rol: string, idx: number) => (
                      <li key={idx} className="text-muted-foreground"><span className="font-medium text-foreground">{rol.split('(')[0]}</span> {rol.includes('(') ? "(" + rol.split('(')[1] : ''}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Mecánicas:</p>
                  <p className="text-sm">{project.fichaTecnica.narrativaGamificacion.mecanicas}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Propósito del Proyecto */}
      {project.proposito && (
        <SectionCard icon={Crosshair} title="Propósito del Proyecto" color="bg-primary/15 text-primary">
          <p className="text-sm leading-relaxed text-muted-foreground">{project.proposito}</p>
        </SectionCard>
      )}

      {/* Justificación */}
      <SectionCard icon={Lightbulb} title="Justificación Pedagógica" color="bg-secondary/20 text-secondary">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.justificacion}</p>
      </SectionCard>

      {/* Contextualización */}
      <SectionCard icon={Users} title="Contextualización" color="bg-warm/20 text-warm">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.contextualizacion}</p>
      </SectionCard>

      {/* Problema */}
      <SectionCard icon={Target} title="Planteamiento del Problema" color="bg-destructive/10 text-destructive">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.problema}</p>
      </SectionCard>

      {/* Contenidos y PDA Organizados por Campo */}
      {project.contenidosYPDA && project.contenidosYPDA.length > 0 ? (
        <div className="space-y-4">
          {project.contenidosYPDA.map((item: any, idx: number) => (
            <SectionCard key={idx} icon={BookOpen} title={"Campo Formativo: " + item.campo} color="bg-primary/5 text-primary">
              <div className="grid gap-6 md:grid-cols-2 mt-2">
                <div>
                  <p className="text-sm font-semibold mb-3 text-primary">Contenidos Seleccionados</p>
                  <ul className="space-y-2">
                    {item.contenidos.map((c: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-3 text-accent-foreground">Procesos de Desarrollo de Aprendizaje (PDA)</p>
                  <ul className="space-y-2">
                    {item.pda.map((p: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-foreground" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionCard>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <SectionCard icon={BookOpen} title="Contenidos Seleccionados" color="bg-primary/10 text-primary">
            <ul className="space-y-2">
              {project.contenidos.map((c: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {c}
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard icon={GraduationCap} title="PDA Seleccionados" color="bg-accent text-accent-foreground">
            <ul className="space-y-2">
              {project.pda.map((p: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-foreground" />
                  {p}
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      )}

      {/* Ejes Articuladores */}
      <Card>
        <CardContent className="p-5">
          <p className="mb-3 text-sm font-semibold">Ejes Articuladores</p>
          <div className="flex flex-wrap gap-2">
            {project.ejes.map((e: string) => (
              <Badge key={e} variant="secondary">{e}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Metodologías */}
      {project.metodologias && project.metodologias.length > 0 && (
        <SectionCard icon={Compass} title="Metodologías Activas (NEM)" color="bg-secondary/15 text-secondary">
          <ul className="space-y-2">
            {project.metodologias.map((m: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                {m}
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      {/* Secuencia Didáctica */}
      <SectionCard icon={Target} title="Ruta de Implementación (Fases/Momentos)" color="bg-primary/10 text-primary">
        <div className="space-y-8 mt-2">
          {project.fases.map((fase: any, i: number) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-4 bg-primary/5 p-3 rounded-lg border border-primary/10">
                <h4 className="font-sans text-sm font-bold text-primary flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">{i + 1}</span>
                  {fase.nombre}
                </h4>
                <Badge variant="secondary" className="text-xs font-semibold">{fase.duracion}</Badge>
              </div>
              <div className="pl-1">
                {fase.actividades.map((a: string, j: number) => (
                  <ActivityDayCard key={j} text={a} index={j} />
                ))}
              </div>
              {i < project.fases.length - 1 && <Separator className="mt-8 mb-4 border-2 border-border/50" />}
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Libros de Texto Gratuitos */}
      {project.librosTexto && project.librosTexto.length > 0 && (
        <SectionCard icon={Library} title="Integración de Libros de Texto Gratuitos" color="bg-warm/15 text-warm">
          <div className="space-y-4">
            <p className="text-xs text-muted-foreground italic">
              Se sugiere consultar los siguientes materiales de la SEP para enriquecer las actividades y vincular los contenidos del programa con los libros de texto:
            </p>
            {project.librosTexto.map((item: { campo: string; libros: string[] }, i: number) => (
              <div key={i}>
                <p className="text-sm font-semibold mb-2">{item.campo}</p>
                <ul className="space-y-1.5">
                  {item.libros.map((libro: string, j: number) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <BookOpen className="h-4 w-4 mt-0.5 shrink-0 text-warm" />
                      {libro}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Estrategia Nacional & Inclusión */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-secondary/30 bg-secondary/5">
          <CardContent className="p-5 space-y-2">
            <p className="text-sm font-semibold">Estrategia Nacional SEP</p>
            <p className="text-sm text-muted-foreground">{project.estrategiaNacional}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-3">
            <p className="text-sm font-semibold">Inclusión y Diversidad</p>
            <ul className="space-y-1">
              {project.inclusion.map((item: string, i: number) => (
                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Evaluación */}
      <SectionCard icon={CheckCircle} title="Evaluación" color="bg-success/10 text-success">
        <div className="space-y-5">
          <div>
            <p className="text-sm font-semibold mb-2">Productos Finales</p>
            <div className="flex flex-wrap gap-2">
              {project.productos.map((p: string) => (
                <Badge key={p} variant="outline">{p}</Badge>
              ))}
            </div>
          </div>
          <Separator />
          <div>
            <p className="text-sm font-semibold mb-1">Evaluación Formativa</p>
            <p className="text-sm text-muted-foreground">{project.evaluacion.formativa}</p>
          </div>
          <Separator />
          <div>
            <p className="text-sm font-semibold mb-2">Criterios de Evaluación</p>
            <ul className="space-y-2">
              {project.evaluacion.criterios.map((c: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-success" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionCard>

      {/* Bottom Actions */}
      <div className="flex justify-center gap-3 pb-8">
        <Button
          variant="outline"
          size="lg"
          className="gap-2"
          onClick={async () => {
            await exportProjectToWord(project);
            toast.success("Documento Word descargado");
          }}
        >
          <Download className="h-4 w-4" /> Descargar Word
        </Button>
        <Button size="lg" className="gap-2" onClick={() => { exportProjectToPDF(project); toast.success("PDF descargado"); }}>
          <Download className="h-4 w-4" /> Descargar PDF
        </Button>
      </div>
    </div>
  );
};

export default ProjectPreview;
