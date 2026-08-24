-- Renames the priest_type value 'Pastor Paroki' -> 'Pastor Kepala Paroki'.
-- Run this in the Supabase SQL editor after migrations 001-011.

-- Drop the check constraint first: it still only allows the old value, so the
-- update below would be rejected while it is in place.
do $$
declare
  conname text;
begin
  select con.conname into conname
  from pg_constraint con
  join pg_class rel on rel.oid = con.conrelid
  where rel.relname = 'pastors' and con.contype = 'c'
    and pg_get_constraintdef(con.oid) ilike '%priest_type%';
  if conname is not null then
    execute format('alter table pastors drop constraint %I', conname);
  end if;
end $$;

update pastors set priest_type = 'Pastor Kepala Paroki' where priest_type = 'Pastor Paroki';

alter table pastors add constraint pastors_priest_type_check
  check (priest_type in ('Pastor Kepala Paroki', 'Pastor Rekan'));
