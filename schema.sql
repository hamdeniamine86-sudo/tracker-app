create table public.items(
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 id text not null,
 kind text not null check(kind in('task','check','cat','goal')),
 data jsonb not null check(pg_column_size(data)<10000),
 updated_at bigint not null,
 deleted boolean not null default false,
 primary key(user_id,id)
);
alter table public.items enable row level security;
create policy own_rows on public.items for all to authenticated
 using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
revoke all on public.items from anon;
grant select,insert,update,delete on public.items to authenticated;
create function public.keep_newest() returns trigger language plpgsql set search_path='' as
$$begin if new.updated_at<old.updated_at then return null; end if; return new; end$$;
create trigger keep_newest before update on public.items for each row execute function public.keep_newest();
alter publication supabase_realtime add table public.items;
