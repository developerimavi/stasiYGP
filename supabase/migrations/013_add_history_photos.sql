-- Eight static photos of the parish's history, shown as a slider on /profil.
-- Fixed columns rather than a child table: the count is fixed at eight and the
-- admin screen is a single-row upsert form, so this keeps it to one save.
-- Run this in the Supabase SQL editor after migrations 001-012.

alter table parish_profile add column if not exists history_photo_1 text;
alter table parish_profile add column if not exists history_photo_2 text;
alter table parish_profile add column if not exists history_photo_3 text;
alter table parish_profile add column if not exists history_photo_4 text;
alter table parish_profile add column if not exists history_photo_5 text;
alter table parish_profile add column if not exists history_photo_6 text;
alter table parish_profile add column if not exists history_photo_7 text;
alter table parish_profile add column if not exists history_photo_8 text;
