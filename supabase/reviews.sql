-- Opiniones de visitantes (estrellas + comentario) con email verificado.
-- Se pega en Supabase → SQL Editor → Run. Se puede ejecutar más de una vez.
--
-- Acceso: la tabla tiene RLS activado y NINGUNA política, así que el navegador (clave
-- pública) no puede leer ni escribir nada. Solo el servidor de la web, con la clave
-- secreta (que se salta RLS), guarda y lee opiniones.
--
-- Estados:
--   pending   → enviada, falta pulsar el enlace del correo
--   confirmed → email verificado, a la espera de que tú la apruebes
--   approved  → publicada en la web
--   rejected  → descartada (spam, insultos…)

create table if not exists public.reviews (
  id            uuid primary key default gen_random_uuid(),
  app_slug      text        not null,
  locale        text        not null default 'es' check (locale in ('es', 'en')),
  rating        smallint    not null check (rating between 1 and 5),
  name          text        not null check (char_length(name) between 2 and 60),
  -- Opcional: se puede dejar solo la puntuación. Si hay texto, entre 10 y 2000 caracteres.
  comment       text        check (comment is null or char_length(comment) between 10 and 2000),
  used_since    text        check (used_since is null or char_length(used_since) <= 40),
  -- Avatar elegido por el visitante (clave de src/lib/reviewAvatars.ts). Opcional.
  avatar        text        check (avatar is null or char_length(avatar) <= 20),
  -- Nunca guardamos el email ni la IP: solo hashes con clave secreta (HMAC).
  email_hash    text        not null,
  ip_hash       text,
  status        text        not null default 'pending'
                            check (status in ('pending', 'confirmed', 'approved', 'rejected')),
  created_at    timestamptz not null default now(),
  confirmed_at  timestamptz,
  approved_at   timestamptz
);

-- Una opinión por email y por app.
create unique index if not exists reviews_one_per_email_app
  on public.reviews (app_slug, email_hash);

-- Para listar las publicadas de una app y para el límite de envíos por IP.
create index if not exists reviews_app_status_idx
  on public.reviews (app_slug, status, created_at desc);
create index if not exists reviews_ip_recent_idx
  on public.reviews (ip_hash, created_at desc);

-- Denuncias de opiniones publicadas.
create table if not exists public.review_reports (
  id         uuid primary key default gen_random_uuid(),
  review_id  uuid        not null references public.reviews (id) on delete cascade,
  reason     text        check (reason is null or char_length(reason) <= 300),
  ip_hash    text,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;
alter table public.review_reports enable row level security;

-- Permisos: como el proyecto se creó SIN "Grant API access to new tables automatically",
-- el servidor (clave secreta = rol service_role) necesita permiso explícito. El navegador
-- (anon) y los usuarios (authenticated) siguen sin acceso a estas tablas.
grant select, insert, update, delete on public.reviews to service_role;
grant select, insert, update, delete on public.review_reports to service_role;
