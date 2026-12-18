-- GeoLobby: მონაცემთა ბაზა და უსაფრთხოების წესები
-- ჩასვი მთლიანად Supabase-ის SQL Editor-ში და დააჭირე Run.

-- 1. ადმინისტრატორები (მხოლოდ ისინი ტვირთავენ ფილმებს)
create table if not exists public.admins (email text primary key);
insert into public.admins (email) values
  ('anrigabaidze44@gmail.com'),
  ('forappuse2026@gmail.com'),
  ('lomsadzegabrielo2012@gmail.com')
on conflict do nothing;
alter table public.admins enable row level security; -- არავის შეუძლია ამ სიის წაკითხვა ან შეცვლა საიტიდან

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- 2. ფილმები და კოლექციები
create table if not exists public.movies (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 80),
  kind text not null default 'film' check (kind in ('film','series')),
  genre text not null,
  age text default '',
  year text default '',
  descr text default '' check (char_length(descr) <= 600),
  yt text default '',
  poster_path text,
  video_path text,
  subs jsonb not null default '[]',
  episodes jsonb not null default '[]',
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  ids jsonb not null default '[]',
  created_at timestamptz not null default now()
);

-- 3. მაყურებლების მოქმედებები
create table if not exists public.likes (user_id uuid not null default auth.uid() references auth.users on delete cascade, movie_id uuid not null references public.movies on delete cascade, primary key (user_id, movie_id));
create table if not exists public.views (user_id uuid not null default auth.uid() references auth.users on delete cascade, movie_id uuid not null references public.movies on delete cascade, primary key (user_id, movie_id));
create table if not exists public.ratings (user_id uuid not null default auth.uid() references auth.users on delete cascade, movie_id uuid not null references public.movies on delete cascade, stars int not null check (stars between 1 and 5), primary key (user_id, movie_id));
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  movie_id uuid not null references public.movies on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  parent_id uuid references public.comments on delete cascade,
  body text not null check (char_length(body) between 1 and 300),
  author_name text,
  created_at timestamptz not null default now()
);
create table if not exists public.comment_likes (user_id uuid not null default auth.uid() references auth.users on delete cascade, comment_id uuid not null references public.comments on delete cascade, primary key (user_id, comment_id));
create table if not exists public.user_state (user_id uuid primary key default auth.uid() references auth.users on delete cascade, later jsonb not null default '[]', prog jsonb not null default '{}', lang text default 'ka', updated_at timestamptz default now());

-- კომენტარის ავტორის სახელს ბაზა თვითონ წერს Google-ის ანგარიშიდან (ვერავინ გააყალბებს)
create or replace function public.set_comment_author() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.user_id := auth.uid();
  new.created_at := now();
  select coalesce(raw_user_meta_data ->> 'full_name', raw_user_meta_data ->> 'name', split_part(email, '@', 1))
    into new.author_name from auth.users where id = auth.uid();
  return new;
end $$;
drop trigger if exists comments_author on public.comments;
create trigger comments_author before insert on public.comments for each row execute function public.set_comment_author();

-- 4. უსაფრთხოების წესები (Row Level Security)
alter table public.movies enable row level security;
alter table public.collections enable row level security;
alter table public.likes enable row level security;
alter table public.views enable row level security;
alter table public.ratings enable row level security;
alter table public.comments enable row level security;
alter table public.comment_likes enable row level security;
alter table public.user_state enable row level security;

-- ფილმებს და კოლექციებს ყველა ხედავს, ცვლის მხოლოდ ადმინი
create policy "movies read" on public.movies for select using (true);
create policy "movies admin write" on public.movies for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "collections read" on public.collections for select using (true);
create policy "collections admin write" on public.collections for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ლაიქები, ნახვები, შეფასებები, კომენტარის ლაიქები: ყველა ხედავს, თითოეული მხოლოდ თავისას წერს/შლის
create policy "likes read" on public.likes for select using (true);
create policy "likes own" on public.likes for insert to authenticated with check (user_id = auth.uid());
create policy "likes own delete" on public.likes for delete to authenticated using (user_id = auth.uid());
create policy "views read" on public.views for select using (true);
create policy "views own" on public.views for insert to authenticated with check (user_id = auth.uid());
create policy "ratings read" on public.ratings for select using (true);
create policy "ratings own insert" on public.ratings for insert to authenticated with check (user_id = auth.uid());
create policy "ratings own update" on public.ratings for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "ratings own delete" on public.ratings for delete to authenticated using (user_id = auth.uid());
create policy "clikes read" on public.comment_likes for select using (true);
create policy "clikes own" on public.comment_likes for insert to authenticated with check (user_id = auth.uid());
create policy "clikes own delete" on public.comment_likes for delete to authenticated using (user_id = auth.uid());

-- კომენტარებს ყველა ხედავს; წერს ნებისმიერი შესული; შლის ავტორი ან ადმინი (მოდერაცია)
create policy "comments read" on public.comments for select using (true);
create policy "comments insert" on public.comments for insert to authenticated with check (true);
create policy "comments delete" on public.comments for delete to authenticated using (user_id = auth.uid() or public.is_admin());

-- პირადი სია და „გააგრძელე ყურება“ მხოლოდ საკუთარ თავს ჩანს
create policy "state own" on public.user_state for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 5. ფაილების საცავი: პოსტერები, ვიდეოები, სუბტიტრები (ყველა ხედავს, ტვირთავს მხოლოდ ადმინი)
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy "media admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media admin update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media admin delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
