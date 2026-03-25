// Capa de Persistencia - "La Memoria de la App"
// Este archivo permite que los proyectos se guarden en el navegador del docente, separados por usuario.

export interface Project {
    id: string;
    titulo: string;
    campo: string; // Para compatibilidad con el dashboard
    campos: string[];
    grado: string;
    nivel: string;
    fecha: string;
    [key: string]: any;
}

const getStorageKey = (userId: string) => `eduproyectos_saved_data_${userId}`;

export const storage = {
    // Guardar un nuevo proyecto
    saveProject: (userId: string, project: any): void => {
        try {
            if (!userId) return;
            const existing = storage.getProjects(userId);
            // Aseguramos que tenga el formato que el Dashboard espera
            const formattedProject = {
                ...project,
                campo: project.campos?.[0] || "General", // Usamos el primer campo para la vista rápida
                title: project.titulo // Alias para compatibilidad
            };

            const updated = [formattedProject, ...existing];
            localStorage.setItem(getStorageKey(userId), JSON.stringify(updated));
        } catch (error) {
            console.error("Error al guardar:", error);
        }
    },

    // Obtener todos los proyectos
    getProjects: (userId: string): Project[] => {
        try {
            if (!userId) return [];
            const data = localStorage.getItem(getStorageKey(userId));
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error("Error al obtener:", error);
            return [];
        }
    },

    // Eliminar un proyecto por ID
    deleteProject: (userId: string, id: string): void => {
        try {
            if (!userId) return;
            const existing = storage.getProjects(userId);
            const filtered = existing.filter(p => p.id !== id);
            localStorage.setItem(getStorageKey(userId), JSON.stringify(filtered));
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    },

    // Obtener uso mensual
    getCreationCountThisMonth: (userId: string): number => {
        try {
            if (!userId) return 0;
            const key = `eduproyectos_usage_${userId}`;
            const dataStr = localStorage.getItem(key);
            const data = dataStr ? JSON.parse(dataStr) : {};
            
            const currentMonth = new Date().toISOString().slice(0, 7); // "YYYY-MM"
            return data[currentMonth] || 0;
        } catch (error) {
            return 0;
        }
    },

    // Incrementar contador mensual
    incrementCreationCount: (userId: string): void => {
        try {
            if (!userId) return;
            const key = `eduproyectos_usage_${userId}`;
            const dataStr = localStorage.getItem(key);
            const data = dataStr ? JSON.parse(dataStr) : {};
            
            const currentMonth = new Date().toISOString().slice(0, 7); // "YYYY-MM"
            data[currentMonth] = (data[currentMonth] || 0) + 1;
            
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error("Error al actualizar estadísticas de uso:", error);
        }
    }
};
