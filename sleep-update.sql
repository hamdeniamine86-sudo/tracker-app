alter table public.items drop constraint if exists items_kind_check;
alter table public.items add constraint items_kind_check
 check(kind in('task','check','cat','goal','water','meal','sport','sleep'));
