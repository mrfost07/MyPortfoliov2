-- ============================================================
-- Hero word + navbar label
-- Run in: Supabase Dashboard -> SQL Editor
-- ============================================================
-- hero_word  : the single giant word across the hero ("ENGINEER").
--              Falls back to the last word of `designation` when empty.
-- short_name : the navbar / offcanvas logo text ("Renier F").
--              Falls back to first name + last initial when empty.
--
-- Both are optional. The site renders correctly without this migration —
-- the admin form only sends columns that already exist on the row.
-- ============================================================

ALTER TABLE profile ADD COLUMN IF NOT EXISTS hero_word text;
ALTER TABLE profile ADD COLUMN IF NOT EXISTS short_name text;
