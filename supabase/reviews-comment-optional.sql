-- Migración: el comentario de una opinión pasa a ser OPCIONAL (solo estrellas).
-- Pégala en Supabase -> SQL Editor -> Run. Se puede ejecutar más de una vez.
-- Las opiniones que ya existen no cambian.

alter table public.reviews drop constraint if exists reviews_comment_check;
alter table public.reviews alter column comment drop not null;
alter table public.reviews
  add constraint reviews_comment_check
  check (comment is null or char_length(comment) between 10 and 2000);
