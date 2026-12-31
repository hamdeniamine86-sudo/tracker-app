-- Safe to run more than once. It keeps your existing data.
create table if not exists public.items(
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 id text not null,
 kind text not null,
 data jsonb not null check(pg_column_size(data)<10000),
 updated_at bigint not null,
 deleted boolean not null default false,
 primary key(user_id,id)
);
alter table public.items drop constraint if exists items_kind_check;
alter table public.items add constraint items_kind_check
 check(kind in('task','check','cat','goal','water','meal','sport','sleep'));
alter table public.items drop constraint if exists items_id_length;
alter table public.items add constraint items_id_length check(length(id)<=200) not valid;

-- Each user can only reach their own rows.
alter table public.items enable row level security;
drop policy if exists own_rows on public.items;
create policy own_rows on public.items for all to authenticated
 using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
revoke all on public.items from anon, authenticated;
grant select,insert,update,delete on public.items to authenticated;

create or replace function public.keep_newest() returns trigger language plpgsql set search_path='' as
$$begin if new.updated_at<old.updated_at then return null; end if; return new; end$$;
drop trigger if exists keep_newest on public.items;
create trigger keep_newest before update on public.items for each row execute function public.keep_newest();

do $$begin
 alter publication supabase_realtime add table public.items;
exception when duplicate_object then null;
end$$;

create or replace function public.delete_own_account() returns void
language sql security definer set search_path='' as
$$ delete from auth.users where id=(select auth.uid()); $$;
revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;

notify pgrst, 'reload schema';
