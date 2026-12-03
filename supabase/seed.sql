-- Impact Haven Seed Data
-- 8 Ghanaian Properties across Takoradi and Accra with Full Cadastral Intelligence

-- 1. Insert Initial Profiles (Surveyor, Admin, and Property Owners)
-- Note: Replace UUIDs with valid auth.users UUIDs when importing in Supabase console, or insert with gen_random_uuid()
INSERT INTO public.profiles (id, full_name, phone_whatsapp, email, role)
VALUES
    ('c0000000-0000-0000-0000-000000000001', 'Ing. Kwame Mensah', '+233244567890', 'kwame.mensah@cadastre.impacthaven.com', 'admin'),
    ('c0000000-0000-0000-0000-000000000002', 'Nana Yaw Boateng', '+233201234567', 'nana.boateng@example.com', 'owner'),
    ('c0000000-0000-0000-0000-000000000003', 'Dr. Akosua Serwaa', '+233249876543', 'akosua.serwaa@example.com', 'customer')
ON CONFLICT (id) DO UPDATE SET full_name = EXCLUDED.full_name;

-- 2. Properties Seed
INSERT INTO public.properties (
    id, reference_code, owner_id, title, description, property_type, listing_type, status,
    price, currency, city, neighborhood, latitude, longitude, is_featured, verified_at, created_at
) VALUES
(
    'a0000000-0000-0000-0000-000000000001',
    'IH-TK-0418',
    'c0000000-0000-0000-0000-000000000002',
    'Serviced Residential Plot — Anaji Choice',
    'Prime serviced residential plot in the desirable Anaji Hills Enclave. Cleared, pegged, and direct vehicular access with 4 corner boundary pillars cast and verified on-site by certified GhIS surveyors. Lands Commission search certified clear of stool or family disputes.',
    'land',
    'sale',
    'available',
    420000.00,
    'GHS',
    'Takoradi',
    'Anaji',
    4.938700,
    -1.749100,
    true,
    '2024-01-15 10:30:00+00',
    NOW() - INTERVAL '15 days'
),
(
    'a0000000-0000-0000-0000-000000000002',
    'IH-ACC-0842',
    'c0000000-0000-0000-0000-000000000002',
    'Contemporary 4-Bedroom Villa',
    'Architecturally distinct modern luxury villa situated in East Legon Hills. Features manicured grounds, infinity pool, custom security gate, and high-specification smart interior. Full boundary audit completed with certified deed registration.',
    'house',
    'sale',
    'available',
    3420000.00,
    'GHS',
    'Accra',
    'East Legon',
    5.651240,
    -0.147210,
    true,
    '2024-01-20 14:00:00+00',
    NOW() - INTERVAL '12 days'
),
(
    'a0000000-0000-0000-0000-000000000003',
    'IH-TK-0912',
    'c0000000-0000-0000-0000-000000000002',
    'Executive 5-Bedroom Residence',
    'Sprawling executive estate on Airport Ridge with panoramic views over Sekondi-Takoradi. Features ensuite master wing, swimming pool, detached staff quarters, 3-phase ECG grid power, and high-elevation flood-safe topography.',
    'house',
    'sale',
    'available',
    4080000.00,
    'GHS',
    'Takoradi',
    'Airport Ridge',
    4.908000,
    -1.774500,
    true,
    '2024-01-18 09:15:00+00',
    NOW() - INTERVAL '10 days'
),
(
    'a0000000-0000-0000-0000-000000000004',
    'IH-TK-0782',
    'c0000000-0000-0000-0000-000000000002',
    'Modern Haven Oceanview Estate',
    'Spectacular beachfront contemporary estate along Takoradi Beach Road with unbroken Atlantic Ocean frontage. Successfully surveyed, audited, and closed via diaspora legal escrow with authenticated Lands Commission conveyance.',
    'house',
    'sale',
    'sold_out',
    4920000.00,
    'GHS',
    'Takoradi',
    'Beach Road',
    4.887200,
    -1.749000,
    true,
    '2023-11-10 11:00:00+00',
    NOW() - INTERVAL '30 days'
),
(
    'a0000000-0000-0000-0000-000000000005',
    'IH-CAN-1102',
    'c0000000-0000-0000-0000-000000000002',
    'Cantonments Prime Commercial Plot',
    'Rare commercial zoned corner parcel in the diplomatic enclave of Cantonments. Ideal for corporate headquarters, boutique embassies, or ultra-luxury mixed-use development. Surveyed with 4 concrete pillars and registered title certificate.',
    'commercial',
    'sale',
    'available',
    7800000.00,
    'GHS',
    'Accra',
    'Cantonments',
    5.580200,
    -0.176500,
    false,
    '2024-01-22 16:30:00+00',
    NOW() - INTERVAL '8 days'
),
(
    'a0000000-0000-0000-0000-000000000006',
    'IH-TK-0533',
    'c0000000-0000-0000-0000-000000000002',
    'Green Valley Serviced Acreage',
    'Lush residential land parcel in Fijai, Takoradi. Gentle 2% slope with red laterite compact subsoil, ready for immediate foundation casting. Fully accessible via 40ft cleared community road.',
    'land',
    'sale',
    'available',
    320000.00,
    'GHS',
    'Takoradi',
    'Fijai',
    4.931200,
    -1.742000,
    false,
    '2024-01-25 11:00:00+00',
    NOW() - INTERVAL '5 days'
),
(
    'a0000000-0000-0000-0000-000000000007',
    'IH-AIR-0309',
    'c0000000-0000-0000-0000-000000000002',
    'Airport Residential 3-Bed Penthouse',
    'High-end designer penthouse apartment in Airport Residential Area. 3 ensuite bedrooms, private terrace, backup power & treated borehole water. Currently under formal acquisition escrow.',
    'apartment',
    'sale',
    'under_offer',
    5100000.00,
    'GHS',
    'Accra',
    'Airport Residential',
    5.602500,
    -0.181200,
    false,
    '2024-01-12 09:00:00+00',
    NOW() - INTERVAL '18 days'
),
(
    'a0000000-0000-0000-0000-000000000008',
    'IH-ABU-0010',
    'c0000000-0000-0000-0000-000000000002',
    'Aburi Hills Eco-Retreat Villa',
    'Serene mountainside getaway perched on the Aburi ridge overlooking Greater Accra. Handcrafted stonework, solar microgrid, and mature organic citrus orchard. Conveyance finalized and archived to deeds registry.',
    'house',
    'sale',
    'sold_out',
    3600000.00,
    'GHS',
    'Accra',
    'Aburi Hills',
    5.845000,
    -0.175000,
    false,
    '2023-12-05 15:45:00+00',
    NOW() - INTERVAL '40 days'
)
ON CONFLICT (id) DO NOTHING;

-- 3. Property Specs Seed
INSERT INTO public.property_specs (
    property_id, plot_dimensions, floor_area_sqm, bedrooms, bathrooms, title_status, survey_notes
) VALUES
(
    'a0000000-0000-0000-0000-000000000001',
    '70 x 100 ft (0.16 Acre / 650 m²)',
    NULL,
    NULL,
    NULL,
    'Indenture Clear (Lands Commission Search)',
    'Parcel Boundary Point P1 to P2 - 70ft Front Road Alignment: Cleared, pegged, and direct vehicular access frontage. 4 concrete beacons firmly cast with brass identifier pins. Zero competing stool claims or overlapping site plans identified.'
),
(
    'a0000000-0000-0000-0000-000000000002',
    '100 x 100 ft (0.22 Acre / 920 m²)',
    420,
    4,
    4.5,
    'Registered Title Certificate (GA/23/04)',
    'Fully walled and gated architectural contemporary home on registered residential plot. Topographic slope is negligible (<1.5%). All corner survey pillars (GA/894/23-1 through 4) physically cleared and checked against the Adentan Lands Commission cadastral sheet.'
),
(
    'a0000000-0000-0000-0000-000000000003',
    '120 x 120 ft (0.33 Acre / 1335 m²)',
    580,
    5,
    5.0,
    'Freehold Stool Deed Certified (WR/19/08)',
    'High elevation parcel on Airport Ridge bedrock. Superior natural stormwater runoff with zero pooling during heavy monsoon periods. Boundary pillars firmly anchored.'
),
(
    'a0000000-0000-0000-0000-000000000004',
    '100 x 150 ft (0.35 Acre / 1410 m²)',
    460,
    4,
    4.0,
    'Closed Conveyance (Lands Commission Archived)',
    'Direct beachfront alignment. Surveyed and closed via diaspora institutional escrow. Title transferred with final indenture registration.'
),
(
    'a0000000-0000-0000-0000-000000000005',
    '150 x 200 ft (0.68 Acre / 2780 m²)',
    NULL,
    NULL,
    NULL,
    'Registered Lands Commission Title (GA/CAN-09)',
    'Corner commercial parcel with dual access roads (60ft and 40ft reserve). 3-phase ECG transformer directly opposite boundary.'
),
(
    'a0000000-0000-0000-0000-000000000006',
    '80 x 100 ft (0.18 Acre / 740 m²)',
    NULL,
    NULL,
    NULL,
    'Valid Indenture & GhIS Cadastral Sheet',
    'Pillar Zone Fijai Block 4B. Boundary points P1 through P4 checked. Well-graded terrain with quick connection to Takoradi central corridor.'
),
(
    'a0000000-0000-0000-0000-000000000007',
    '240 m² Penthouse Floorplan',
    240,
    3,
    3.5,
    'Sectional Title & Leasehold Indenture',
    'Strata title verification confirmed with sectional plan lodged at Accra Land Title Registry. Dedicated 2-car covered parking.'
),
(
    'a0000000-0000-0000-0000-000000000008',
    '150 x 150 ft (0.51 Acre / 2100 m²)',
    380,
    4,
    4.0,
    'Closed Conveyance Archive',
    'Historic hills plot with terraced landscaping and registered perimeter deed.'
)
ON CONFLICT (property_id) DO NOTHING;

-- 4. Property Media Seed
INSERT INTO public.property_media (property_id, file_url, media_type, is_cover, sort_order)
VALUES
-- Anaji Plot
('a0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1),
('a0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=800&q=80', 'photo', false, 2),
('a0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80', 'site_plan', false, 3),

-- East Legon Villa
('a0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1),
('a0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80', 'photo', false, 2),
('a0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', 'site_plan', false, 3),

-- Airport Ridge Residence
('a0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1),
('a0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', 'photo', false, 2),

-- Beach Road Sold Out Estate
('a0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1),
('a0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80', 'photo', false, 2),

-- Cantonments Commercial
('a0000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1),

-- Fijai Plot
('a0000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1),

-- Airport Penthouse
('a0000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1),

-- Aburi Hills Villa
('a0000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80', 'photo', true, 1)
ON CONFLICT DO NOTHING;

-- 5. Inquiries Seed
INSERT INTO public.inquiries (
    property_id, customer_name, customer_phone, customer_email, preferred_date, inspection_format, status
) VALUES
(
    'a0000000-0000-0000-0000-000000000001',
    'Samuel Osei-Bonsu',
    '+233241234567',
    'samuel.osei@diasporainvest.co.uk',
    CURRENT_DATE + INTERVAL '3 days',
    'in_person',
    'new'
),
(
    'a0000000-0000-0000-0000-000000000002',
    'Kofi Mensah Addo',
    '+233509876543',
    'kofi.addo@ghanafirms.com',
    CURRENT_DATE + INTERVAL '5 days',
    'live_video',
    'contacted'
),
(
    'a0000000-0000-0000-0000-000000000005',
    'Consortium Apex Capital',
    '+233244112233',
    'investments@apexgh.com',
    CURRENT_DATE + INTERVAL '2 days',
    'in_person',
    'viewing_scheduled'
)
ON CONFLICT DO NOTHING;
