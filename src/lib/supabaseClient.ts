import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verificación de variables de entorno con advertencia clara
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("⚠️ Advertencia: Faltan las variables de entorno de Supabase (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY).");
  console.warn("Asegúrate de tener un archivo .env configurado correctamente en la raíz del proyecto.");
}

// Exportamos el cliente. Si faltan las variables, usamos strings vacíos para evitar error de importación,
// pero el cliente lanzará errores informativos al usarse.
export const supabase = createClient(
  supabaseUrl || "https://placeholder-url.supabase.co",
  supabaseAnonKey || "placeholder-key"
);
