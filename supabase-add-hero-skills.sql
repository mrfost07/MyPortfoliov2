-- ============================================================
-- Hero highlight list
-- Run in: Supabase Dashboard -> SQL Editor
-- ============================================================
-- show_in_hero : marks a skill for the list inside the hero card
--                ("HTML / CSS / React ..." under the intro line).
--                When nothing is marked, the hero falls back to the
--                first few enabled skills, which is the current behaviour.
--
-- Optional. The admin form only writes this column when it exists.
-- ============================================================

ALTER TABLE skills ADD COLUMN IF NOT EXISTS show_in_hero boolean NOT NULL DEFAULT false;

-- Optional: seed it from whatever the hero happens to show right now.
-- UPDATE skills SET show_in_hero = true
-- WHERE name IN ('HTML', 'CSS', 'React', 'JS', 'Next JS');
