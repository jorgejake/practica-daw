-- Tabla del progreso de DAW en Supabase (mismo proyecto que la app de Paula, tabla aparte).
-- Pégalo en Supabase → SQL Editor → New query → Run. Solo hace falta una vez.
create table if not exists public.daw_progress (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null
);

alter table public.daw_progress enable row level security;

-- Cada persona solo ve y cambia su propia fila.
create policy "daw: leer lo propio" on public.daw_progress
  for select to authenticated using (auth.uid() = user_id);
create policy "daw: crear lo propio" on public.daw_progress
  for insert to authenticated with check (auth.uid() = user_id);
create policy "daw: cambiar lo propio" on public.daw_progress
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update on public.daw_progress to authenticated;
