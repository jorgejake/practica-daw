// Perfil en la nube (Supabase). Es el mismo proyecto que la app de Paula, con la misma cuenta,
// pero el progreso de DAW va en su propia tabla (daw_progress, ver tools/supabase-daw.sql).
// La clave es la pública (publishable): puede ir en la web porque cada usuario solo puede leer y escribir su propia fila.
// Vacío = la app funciona solo en el dispositivo, con copia en archivo o texto.
export const CLOUD = {
  url: 'https://mtibenchdcjefppkexya.supabase.co',
  key: 'sb_publishable_sAJe9r6y6u9RBRnr6ABR6Q_q92Ikwij',
};
