-- École Iliade: base tables (copied from the old site, Archive/Laformatik version/supabase/schema.sql).
-- Run FIRST, only if the Table Editor shows no tables. Then 20261203_site_v2.sql, then 20261204_admission_documents.sql.

-- ==========================================
-- ECOLE ILIADE - CMS SCHEMA MIGRATION SCRIPT
-- Execute in Supabase SQL Editor
-- ==========================================

-- 1. FORMATIONS TABLE
CREATE TABLE IF NOT EXISTS cms_formations (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL CHECK (category IN ('diplomante', 'qualifiante', 'carte')),
    title_fr TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    description_fr TEXT,
    description_ar TEXT,
    duration_fr TEXT,
    duration_ar TEXT,
    certification_fr TEXT,
    certification_ar TEXT,
    image TEXT,
    overview_fr TEXT,
    overview_ar TEXT,
    objectives_fr TEXT[] DEFAULT '{}',
    objectives_ar TEXT[] DEFAULT '{}',
    requirements_fr TEXT[] DEFAULT '{}',
    requirements_ar TEXT[] DEFAULT '{}',
    opportunities_fr TEXT[] DEFAULT '{}',
    opportunities_ar TEXT[] DEFAULT '{}',
    price NUMERIC NOT NULL DEFAULT 0,
    promo_price NUMERIC,
    registration_fee NUMERIC NOT NULL DEFAULT 2000,
    start_date DATE,
    end_date DATE,
    max_students INTEGER DEFAULT 20,
    status TEXT NOT NULL DEFAULT 'Published' CHECK (status IN ('Draft', 'Published', 'Archived', 'Pending')),
    is_featured BOOLEAN NOT NULL DEFAULT false,
    display_order INTEGER NOT NULL DEFAULT 0,
    gallery TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. DETAILED PROGRAMME MODULES
CREATE TABLE IF NOT EXISTS cms_programme_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    formation_id TEXT REFERENCES cms_formations(id) ON DELETE CASCADE,
    title_fr TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    description_fr TEXT,
    description_ar TEXT,
    hours INTEGER DEFAULT 0,
    objectives_fr TEXT[] DEFAULT '{}',
    objectives_ar TEXT[] DEFAULT '{}',
    pdf_url TEXT,
    display_order INTEGER NOT NULL DEFAULT 0
);

-- 3. CAMPUS & LOCATIONS
CREATE TABLE IF NOT EXISTS cms_campuses (
    id TEXT PRIMARY KEY,
    name_fr TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    address_fr TEXT NOT NULL,
    address_ar TEXT NOT NULL,
    city_fr TEXT NOT NULL,
    city_ar TEXT NOT NULL,
    wilaya_fr TEXT NOT NULL,
    wilaya_ar TEXT NOT NULL,
    google_maps_url TEXT,
    gps_coordinates TEXT,
    contact_number TEXT,
    email TEXT,
    description_fr TEXT,
    description_ar TEXT,
    images TEXT[] DEFAULT '{}',
    available_formations TEXT[] DEFAULT '{}',
    active BOOLEAN NOT NULL DEFAULT true
);

-- 4. STAFF & TEACHERS
CREATE TABLE IF NOT EXISTS cms_staff_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    position_fr TEXT NOT NULL,
    position_ar TEXT NOT NULL,
    bio_fr TEXT,
    bio_ar TEXT,
    image_url TEXT,
    qualifications TEXT[] DEFAULT '{}',
    social_links JSONB DEFAULT '{}'::jsonb,
    contact_info TEXT,
    status TEXT NOT NULL DEFAULT 'Published' CHECK (status IN ('Draft', 'Published', 'Archived'))
);

-- 5. TESTIMONIALS
CREATE TABLE IF NOT EXISTS cms_testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_name TEXT NOT NULL,
    formation_id TEXT REFERENCES cms_formations(id) ON DELETE SET NULL,
    testimonial_text_fr TEXT,
    testimonial_text_ar TEXT,
    student_image TEXT,
    rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    approved BOOLEAN NOT NULL DEFAULT false
);

-- 6. MEDIA LIBRARY
CREATE TABLE IF NOT EXISTS cms_media_library (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    size TEXT,
    file_type TEXT,
    url TEXT NOT NULL,
    folder TEXT DEFAULT 'uploads',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. SEO METADATA
CREATE TABLE IF NOT EXISTS cms_seo_metadata (
    page_slug TEXT PRIMARY KEY,
    meta_title_fr TEXT,
    meta_title_ar TEXT,
    meta_description_fr TEXT,
    meta_description_ar TEXT,
    og_title_fr TEXT,
    og_title_ar TEXT,
    og_description_fr TEXT,
    og_description_ar TEXT,
    og_image TEXT,
    canonical_url TEXT,
    url_slug TEXT
);

-- 8. AUDIT LOGS
CREATE TABLE IF NOT EXISTS cms_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_user TEXT NOT NULL,
    action_type TEXT NOT NULL CHECK (action_type IN ('INSERT', 'UPDATE', 'DELETE', 'RESTORE')),
    target_table TEXT NOT NULL,
    record_id TEXT NOT NULL,
    previous_value JSONB,
    new_value JSONB,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. HOMEPAGE SECTIONS
CREATE TABLE IF NOT EXISTS cms_homepage_sections (
    section_type TEXT PRIMARY KEY,
    display_order INTEGER NOT NULL DEFAULT 0,
    config JSONB DEFAULT '{}'::jsonb
);

-- 10. FORMATION VIDEOS
CREATE TABLE IF NOT EXISTS cms_formation_videos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    formation_id TEXT REFERENCES cms_formations(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    video_type TEXT NOT NULL CHECK (video_type IN ('youtube', 'vimeo', 'self-hosted', 'upload')),
    video_url TEXT NOT NULL,
    duration TEXT,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'Published' CHECK (status IN ('Draft', 'Published', 'Archived'))
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS) & AUDIT FUNCTIONS
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE cms_formations ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_programme_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_campuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_staff_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_media_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_seo_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_formation_videos ENABLE ROW LEVEL SECURITY;

-- Create general SELECT policies for public viewers
CREATE POLICY "Public Read Formations" ON cms_formations FOR SELECT USING (status = 'Published');
CREATE POLICY "Public Read Modules" ON cms_programme_modules FOR SELECT USING (true);
CREATE POLICY "Public Read Campuses" ON cms_campuses FOR SELECT USING (active = true);
CREATE POLICY "Public Read Staff" ON cms_staff_members FOR SELECT USING (status = 'Published');
CREATE POLICY "Public Read Testimonials" ON cms_testimonials FOR SELECT USING (approved = true);
CREATE POLICY "Public Read Media" ON cms_media_library FOR SELECT USING (true);
CREATE POLICY "Public Read SEO" ON cms_seo_metadata FOR SELECT USING (true);
CREATE POLICY "Public Read Homepage Sections" ON cms_homepage_sections FOR SELECT USING (true);
CREATE POLICY "Public Read Videos" ON cms_formation_videos FOR SELECT USING (status = 'Published');

-- Create generic write policies for admins
-- (Assumes standard email matching or admin role claims)
CREATE POLICY "Admin All Formations" ON cms_formations FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Modules" ON cms_programme_modules FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Campuses" ON cms_campuses FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Staff" ON cms_staff_members FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Testimonials" ON cms_testimonials FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Media" ON cms_media_library FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All SEO" ON cms_seo_metadata FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Homepage Sections" ON cms_homepage_sections FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Videos" ON cms_formation_videos FOR ALL TO authenticated USING (true);

-- Insert Default Homepage Sections configs
INSERT INTO cms_homepage_sections (section_type, display_order, config) VALUES
('hero', 1, '{"headline": "LinkFlow: Close the rift linking signals and action.", "paragraph": "Shape scattered signals into meaningful outcomes."}'::jsonb),
('features', 2, '{"enabled": true}'::jsonb),
('highlights', 3, '{"enabled": true, "max_displayed": 3}'::jsonb),
('stats', 4, '{"enabled": true}'::jsonb),
('testimonials', 5, '{"enabled": true}'::jsonb),
('partners', 6, '{"enabled": true}'::jsonb),
('cta', 7, '{"enabled": true}'::jsonb)
ON CONFLICT (section_type) DO NOTHING;


-- ==========================================
-- ONLINE/WALK-IN ADMISSIONS & BILLING TABLES
-- ==========================================

-- 11. PROFILES TABLE (For Admin / Sub-admin roles)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'sub_admin' CHECK (role IN ('admin', 'sub_admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 12. REGISTRATIONS TABLE
CREATE TABLE IF NOT EXISTS registrations (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    selected_course_id TEXT REFERENCES cms_formations(id) ON DELETE SET NULL,
    birthdate DATE,
    registration_type TEXT NOT NULL CHECK (registration_type IN ('online', 'walk-in')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'waitlist')),
    has_birth_cert BOOLEAN DEFAULT false,
    has_school_cert BOOLEAN DEFAULT false,
    has_id_copy BOOLEAN DEFAULT false,
    has_medical_certs BOOLEAN DEFAULT false,
    has_police_clearance BOOLEAN DEFAULT false,
    has_residence_cert BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 13. BILLING LEDGERS TABLE
CREATE TABLE IF NOT EXISTS billing_ledgers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registration_id TEXT REFERENCES registrations(id) ON DELETE CASCADE UNIQUE,
    total_due NUMERIC NOT NULL DEFAULT 45000,
    total_paid NUMERIC NOT NULL DEFAULT 0,
    registration_fee_paid BOOLEAN DEFAULT false,
    tranche_1_paid BOOLEAN DEFAULT false,
    tranche_2_paid BOOLEAN DEFAULT false,
    tranche_3_paid BOOLEAN DEFAULT false,
    payment_method TEXT CHECK (payment_method IN ('cash', 'ccp', 'transfer')),
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing_ledgers ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Allow public read of profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Allow public insert of registrations" ON registrations FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert of billing_ledgers" ON billing_ledgers FOR INSERT WITH CHECK (true);

-- Admin Access
CREATE POLICY "Admin All Profiles" ON profiles FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Registrations" ON registrations FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All Billing Ledgers" ON billing_ledgers FOR ALL TO authenticated USING (true);

