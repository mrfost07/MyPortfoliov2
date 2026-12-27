-- ============================================================
-- "Roles & Experience" circle beside the bio
-- Run in: Supabase Dashboard -> SQL Editor
-- ============================================================
-- experience_count : the big number, e.g. "5+" or "3 yrs".
--                    Falls back to the number of experience entries when empty.
-- experience_label : the text under it.
--                    Falls back to "Roles & Experience" when empty.
--
-- Both are optional. The site renders correctly without this migration —
-- the admin form keeps the two fields locked until the columns exist.
-- ============================================================

ALTER TABLE profile ADD COLUMN IF NOT EXISTS experience_count text;
ALTER TABLE profile ADD COLUMN IF NOT EXISTS experience_label text;
