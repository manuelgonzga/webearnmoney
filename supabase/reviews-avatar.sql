-- Migración: avatar opcional en las opiniones (el visitante elige un dibujo).
-- Pégala en Supabase -> SQL Editor -> Run. Se puede ejecutar más de una vez.
-- Las opiniones que ya existen no cambian (quedan sin avatar y muestran las iniciales).

alter table public.reviews
  add column if not exists avatar text
  check (avatar is null or char_length(avatar) <= 20);
