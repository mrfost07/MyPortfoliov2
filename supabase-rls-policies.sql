-- ============================================================
-- SUPABASE RLS SECURITY FIX
-- Run this entire script in: Supabase Dashboard → SQL Editor
-- ============================================================
-- This enables Row Level Security on all tables and creates
-- policies that allow:
--   ✅ PUBLIC read access (portfolio visitors can see your data)
--   🔒 AUTHENTICATED-ONLY write access (only you can modify data)
-- ============================================================

-- ========================
-- TABLE: profile
-- ========================
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on profile"
  ON profile FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on profile"
  ON profile FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on profile"
  ON profile FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on profile"
  ON profile FOR DELETE
  TO authenticated
  USING (true);

-- ========================
-- TABLE: experience
-- ========================
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on experience"
  ON experience FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on experience"
  ON experience FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on experience"
  ON experience FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on experience"
  ON experience FOR DELETE
  TO authenticated
  USING (true);

-- ========================
-- TABLE: skills
-- ========================
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on skills"
  ON skills FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on skills"
  ON skills FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on skills"
  ON skills FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on skills"
  ON skills FOR DELETE
  TO authenticated
  USING (true);

-- ========================
-- TABLE: education
-- ========================
ALTER TABLE education ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on education"
  ON education FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on education"
  ON education FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on education"
  ON education FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on education"
  ON education FOR DELETE
  TO authenticated
  USING (true);

-- ========================
-- TABLE: projects
-- ========================
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

-- ========================
-- TABLE: achievements
-- ========================
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on achievements"
  ON achievements FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on achievements"
  ON achievements FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on achievements"
  ON achievements FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on achievements"
  ON achievements FOR DELETE
  TO authenticated
  USING (true);

-- ========================
-- TABLE: certificates
-- ========================
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on certificates"
  ON certificates FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on certificates"
  ON certificates FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on certificates"
  ON certificates FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on certificates"
  ON certificates FOR DELETE
  TO authenticated
  USING (true);

-- ========================
-- TABLE: blogs
-- ========================
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on blogs"
  ON blogs FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on blogs"
  ON blogs FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on blogs"
  ON blogs FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on blogs"
  ON blogs FOR DELETE
  TO authenticated
  USING (true);

-- ============================================================
-- STORAGE BUCKET: portfolio
-- ============================================================
-- These policies secure file uploads in the 'portfolio' bucket.
-- Public can view/download files, only authenticated can upload/delete.

-- Allow public to view files
CREATE POLICY "Allow public read on portfolio storage"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio');

-- Allow authenticated users to upload files
CREATE POLICY "Allow authenticated upload to portfolio storage"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'portfolio');

-- Allow authenticated users to update files
CREATE POLICY "Allow authenticated update in portfolio storage"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'portfolio')
  WITH CHECK (bucket_id = 'portfolio');

-- Allow authenticated users to delete files
CREATE POLICY "Allow authenticated delete from portfolio storage"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'portfolio');

-- ============================================================
-- DONE! Verify by checking:
-- 1. Supabase Dashboard → Authentication → Policies (all tables should show policies)
-- 2. Your portfolio site loads normally (public read works)
-- 3. Admin dashboard CRUD works when logged in
-- 4. Anonymous write attempts are blocked
-- ============================================================
