-- Impact Haven Database Schema Migration
-- Real Estate Cadastral & Verification Platform in Ghana

-- 1. Create Enums
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('customer', 'owner', 'surveyor', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE property_type AS ENUM ('land', 'apartment', 'house', 'commercial');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE listing_type AS ENUM ('sale', 'rent');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE property_status AS ENUM ('pending_survey', 'surveyed_draft', 'available', 'under_offer', 'sold_out');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE inquiry_status AS ENUM ('new', 'contacted', 'viewing_scheduled', 'closed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone_whatsapp TEXT,
    email TEXT,
    role user_role NOT NULL DEFAULT 'customer',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Trigger to create profile upon new auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, email, role, phone_whatsapp)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'full_name', 'Impact Haven User'),
        new.email,
        COALESCE((new.raw_user_meta_data->>'role')::user_role, 'customer'),
        new.raw_user_meta_data->>'phone_whatsapp'
    )
    ON CONFLICT (id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        email = EXCLUDED.email;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 3. Properties Table
CREATE TABLE IF NOT EXISTS public.properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference_code TEXT UNIQUE NOT NULL,
    owner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    description TEXT,
    property_type property_type NOT NULL,
    listing_type listing_type NOT NULL DEFAULT 'sale',
    status property_status NOT NULL DEFAULT 'pending_survey',
    price NUMERIC(14,2) NOT NULL,
    currency TEXT NOT NULL DEFAULT 'GHS',
    city TEXT NOT NULL,
    neighborhood TEXT NOT NULL,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Property Specs Table
CREATE TABLE IF NOT EXISTS public.property_specs (
    property_id UUID PRIMARY KEY REFERENCES public.properties(id) ON DELETE CASCADE,
    plot_dimensions TEXT,
    floor_area_sqm NUMERIC,
    bedrooms INT,
    bathrooms NUMERIC(3,1),
    title_status TEXT NOT NULL DEFAULT 'Indenture & Site Plan Verified',
    survey_notes TEXT
);

-- 5. Property Media Table
CREATE TABLE IF NOT EXISTS public.property_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    file_url TEXT NOT NULL,
    media_type TEXT NOT NULL CHECK (media_type IN ('photo', 'site_plan')),
    is_cover BOOLEAN NOT NULL DEFAULT false,
    sort_order INT NOT NULL DEFAULT 0
);

-- 6. Inquiries Table
CREATE TABLE IF NOT EXISTS public.inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    preferred_date DATE,
    inspection_format TEXT DEFAULT 'in_person',
    status inquiry_status NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 7. Verification Gate Trigger: Prevent status -> 'available' without verified_at
CREATE OR REPLACE FUNCTION public.check_property_verification_gate()
RETURNS trigger AS $$
BEGIN
    IF (NEW.status = 'available' AND NEW.verified_at IS NULL) THEN
        RAISE EXCEPTION 'A property cannot be published as available without a verified_at timestamp set by a certified GhIS cadastral surveyor.';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_property_verification_gate ON public.properties;
CREATE TRIGGER trigger_property_verification_gate
    BEFORE INSERT OR UPDATE OF status, verified_at ON public.properties
    FOR EACH ROW EXECUTE PROCEDURE public.check_property_verification_gate();

-- 8. Storage Bucket Setup
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-media', 'property-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage Policies
DROP POLICY IF EXISTS "Public can view property media" ON storage.objects;
CREATE POLICY "Public can view property media"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'property-media');

DROP POLICY IF EXISTS "Admin and surveyors can upload property media" ON storage.objects;
CREATE POLICY "Admin and surveyors can upload property media"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'property-media' AND
        (EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role IN ('admin', 'surveyor')
        ) OR auth.role() = 'service_role')
    );

DROP POLICY IF EXISTS "Admin and surveyors can delete property media" ON storage.objects;
CREATE POLICY "Admin and surveyors can delete property media"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'property-media' AND
        (EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role IN ('admin', 'surveyor')
        ) OR auth.role() = 'service_role')
    );

-- 9. Row-Level Security (RLS) Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_specs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

DROP POLICY IF EXISTS "Staff can view all profiles" ON public.profiles;
CREATE POLICY "Staff can view all profiles"
    ON public.profiles FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role IN ('admin', 'surveyor')
        )
    );

-- Properties Policies
DROP POLICY IF EXISTS "Public can view active and archived properties" ON public.properties;
CREATE POLICY "Public can view active and archived properties"
    ON public.properties FOR SELECT
    USING (status IN ('available', 'under_offer', 'sold_out'));

DROP POLICY IF EXISTS "Owners can view own properties" ON public.properties;
CREATE POLICY "Owners can view own properties"
    ON public.properties FOR SELECT
    USING (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Public can submit pending listing" ON public.properties;
CREATE POLICY "Public can submit pending listing"
    ON public.properties FOR INSERT
    WITH CHECK (status = 'pending_survey');

DROP POLICY IF EXISTS "Staff has full access to properties" ON public.properties;
CREATE POLICY "Staff has full access to properties"
    ON public.properties FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role IN ('admin', 'surveyor')
        )
    );

-- Property Specs Policies
DROP POLICY IF EXISTS "Public can view specs for public properties" ON public.property_specs;
CREATE POLICY "Public can view specs for public properties"
    ON public.property_specs FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.properties p
            WHERE p.id = property_specs.property_id
            AND p.status IN ('available', 'under_offer', 'sold_out')
        )
    );

DROP POLICY IF EXISTS "Public can insert specs for pending property" ON public.property_specs;
CREATE POLICY "Public can insert specs for pending property"
    ON public.property_specs FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.properties p
            WHERE p.id = property_specs.property_id
            AND p.status = 'pending_survey'
        )
    );

-- Property Media Policies
DROP POLICY IF EXISTS "Public can view property media" ON public.property_media;
CREATE POLICY "Public can view property media"
    ON public.property_media FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.properties p
            WHERE p.id = property_media.property_id
            AND p.status IN ('available', 'under_offer', 'sold_out')
        )
    );

DROP POLICY IF EXISTS "Staff has full access to property_media" ON public.property_media;
CREATE POLICY "Staff has full access to property_media"
    ON public.property_media FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role IN ('admin', 'surveyor')
        )
    );

-- Inquiries Policies
DROP POLICY IF EXISTS "Anyone can insert inquiries for non-sold properties" ON public.inquiries;
CREATE POLICY "Anyone can insert inquiries for non-sold properties"
    ON public.inquiries FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.properties p
            WHERE p.id = inquiries.property_id
            AND p.status != 'sold_out'
        )
    );

DROP POLICY IF EXISTS "Users can view their own inquiries" ON public.inquiries;
CREATE POLICY "Users can view their own inquiries"
    ON public.inquiries FOR SELECT
    USING (auth.uid() = customer_id);

DROP POLICY IF EXISTS "Staff can manage all inquiries" ON public.inquiries;
CREATE POLICY "Staff can manage all inquiries"
    ON public.inquiries FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role IN ('admin', 'surveyor')
        )
    );
