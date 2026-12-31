-- Run once in Supabase > SQL Editor. Lets a signed-in user delete only their own account.
create or replace function public.delete_own_account() returns void
language sql security definer set search_path='' as
$$ delete from auth.users where id=(select auth.uid()); $$;
revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
