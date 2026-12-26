-- Adds an optional YouTube video to the home-page welcome slides.
-- Run this in the Supabase SQL editor BEFORE deploying the matching code:
-- the admin form saves this column, so saving a sambutan fails without it.

alter table welcome_slides add column if not exists video_url text;
