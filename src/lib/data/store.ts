import { PropertyWithDetails, Inquiry, Profile, FilterState, PropertyStatus } from '@/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

export const INITIAL_PROPERTIES: PropertyWithDetails[] = [
  {
    id: 'a0000000-0000-0000-0000-000000000001',
    reference_code: 'IH-TK-0418',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Serviced Residential Plot — Anaji Choice',
    description: 'Prime serviced residential plot in the desirable Anaji Hills Enclave. Cleared, pegged, and direct vehicular access with 4 corner boundary pillars cast and verified on-site by certified GhIS cadastral surveyors. Lands Commission search certified clear of stool or family disputes.',
    property_type: 'land',
    listing_type: 'sale',
    status: 'available',
    price: 420000,
    currency: 'GHS',
    city: 'Takoradi',
    neighborhood: 'Anaji',
    latitude: 4.938700,
    longitude: -1.749100,
    is_featured: true,
    verified_at: '2024-01-15T10:30:00Z',
    created_at: '2024-01-10T08:00:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000001',
      plot_dimensions: '70 x 100 ft (0.16 Acre / 650 m²)',
      floor_area_sqm: null,
      bedrooms: null,
      bathrooms: null,
      title_status: 'Indenture Clear (Lands Commission Search)',
      survey_notes: 'Parcel Boundary Point P1 to P2 - 70ft Front Road Alignment: Cleared, pegged, and direct vehicular access frontage. 4 concrete beacons firmly cast with brass identifier pins. Zero competing stool claims or overlapping site plans identified.',
    },
    media: [
      {
        id: 'm1',
        property_id: 'a0000000-0000-0000-0000-000000000001',
        file_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
      {
        id: 'm2',
        property_id: 'a0000000-0000-0000-0000-000000000001',
        file_url: 'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=800&q=80',
        media_type: 'photo',
        is_cover: false,
        sort_order: 2,
      },
      {
        id: 'm3',
        property_id: 'a0000000-0000-0000-0000-000000000001',
        file_url: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80',
        media_type: 'site_plan',
        is_cover: false,
        sort_order: 3,
      },
    ],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000002',
    reference_code: 'IH-ACC-0842',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Contemporary 4-Bedroom Villa',
    description: 'Architecturally distinct modern luxury villa situated in East Legon Hills. Features manicured grounds, infinity pool, custom security gate, and high-specification smart interior. Full boundary audit completed with certified deed registration.',
    property_type: 'house',
    listing_type: 'sale',
    status: 'available',
    price: 3420000,
    currency: 'GHS',
    city: 'Accra',
    neighborhood: 'East Legon',
    latitude: 5.651240,
    longitude: -0.147210,
    is_featured: true,
    verified_at: '2024-01-20T14:00:00Z',
    created_at: '2024-01-12T09:30:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000002',
      plot_dimensions: '100 x 100 ft (0.22 Acre / 920 m²)',
      floor_area_sqm: 420,
      bedrooms: 4,
      bathrooms: 4.5,
      title_status: 'Registered Title Certificate (GA/23/04)',
      survey_notes: 'Fully walled and gated architectural contemporary home on registered residential plot. Topographic slope is negligible (<1.5%). All corner survey pillars (GA/894/23-1 through 4) physically cleared and checked against the Adentan Lands Commission cadastral sheet.',
    },
    media: [
      {
        id: 'm4',
        property_id: 'a0000000-0000-0000-0000-000000000002',
        file_url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
      {
        id: 'm5',
        property_id: 'a0000000-0000-0000-0000-000000000002',
        file_url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
        media_type: 'photo',
        is_cover: false,
        sort_order: 2,
      },
      {
        id: 'm6',
        property_id: 'a0000000-0000-0000-0000-000000000002',
        file_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        media_type: 'site_plan',
        is_cover: false,
        sort_order: 3,
      },
    ],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000003',
    reference_code: 'IH-TK-0912',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Executive 5-Bedroom Residence',
    description: 'Sprawling executive estate on Airport Ridge with panoramic views over Sekondi-Takoradi. Features ensuite master wing, swimming pool, detached staff quarters, 3-phase ECG grid power, and high-elevation flood-safe topography.',
    property_type: 'house',
    listing_type: 'sale',
    status: 'available',
    price: 4080000,
    currency: 'GHS',
    city: 'Takoradi',
    neighborhood: 'Airport Ridge',
    latitude: 4.908000,
    longitude: -1.774500,
    is_featured: true,
    verified_at: '2024-01-18T09:15:00Z',
    created_at: '2024-01-14T11:00:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000003',
      plot_dimensions: '120 x 120 ft (0.33 Acre / 1335 m²)',
      floor_area_sqm: 580,
      bedrooms: 5,
      bathrooms: 5.0,
      title_status: 'Freehold Stool Deed Certified (WR/19/08)',
      survey_notes: 'High elevation parcel on Airport Ridge bedrock. Superior natural stormwater runoff with zero pooling during heavy monsoon periods. Boundary pillars firmly anchored.',
    },
    media: [
      {
        id: 'm7',
        property_id: 'a0000000-0000-0000-0000-000000000003',
        file_url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
      {
        id: 'm8',
        property_id: 'a0000000-0000-0000-0000-000000000003',
        file_url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        media_type: 'photo',
        is_cover: false,
        sort_order: 2,
      },
    ],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000004',
    reference_code: 'IH-TK-0782',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Modern Haven Oceanview Estate',
    description: 'Spectacular beachfront contemporary estate along Takoradi Beach Road with unbroken Atlantic Ocean frontage. Successfully surveyed, audited, and closed via diaspora legal escrow with authenticated Lands Commission conveyance.',
    property_type: 'house',
    listing_type: 'sale',
    status: 'sold_out',
    price: 4920000,
    currency: 'GHS',
    city: 'Takoradi',
    neighborhood: 'Beach Road',
    latitude: 4.887200,
    longitude: -1.749000,
    is_featured: true,
    verified_at: '2023-11-10T11:00:00Z',
    created_at: '2023-10-15T14:20:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000004',
      plot_dimensions: '100 x 150 ft (0.35 Acre / 1410 m²)',
      floor_area_sqm: 460,
      bedrooms: 4,
      bathrooms: 4.0,
      title_status: 'Closed Conveyance (Lands Commission Archived)',
      survey_notes: 'Direct beachfront alignment. Surveyed and closed via diaspora institutional escrow. Title transferred with final indenture registration.',
    },
    media: [
      {
        id: 'm9',
        property_id: 'a0000000-0000-0000-0000-000000000004',
        file_url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
      {
        id: 'm10',
        property_id: 'a0000000-0000-0000-0000-000000000004',
        file_url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
        media_type: 'photo',
        is_cover: false,
        sort_order: 2,
      },
    ],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000005',
    reference_code: 'IH-CAN-1102',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Cantonments Prime Commercial Plot',
    description: 'Rare commercial zoned corner parcel in the diplomatic enclave of Cantonments. Ideal for corporate headquarters, boutique embassies, or ultra-luxury mixed-use development. Surveyed with 4 concrete pillars and registered title certificate.',
    property_type: 'commercial',
    listing_type: 'sale',
    status: 'available',
    price: 7800000,
    currency: 'GHS',
    city: 'Accra',
    neighborhood: 'Cantonments',
    latitude: 5.580200,
    longitude: -0.176500,
    is_featured: false,
    verified_at: '2024-01-22T16:30:00Z',
    created_at: '2024-01-16T12:00:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000005',
      plot_dimensions: '150 x 200 ft (0.68 Acre / 2780 m²)',
      floor_area_sqm: null,
      bedrooms: null,
      bathrooms: null,
      title_status: 'Registered Lands Commission Title (GA/CAN-09)',
      survey_notes: 'Corner commercial parcel with dual access roads (60ft and 40ft reserve). 3-phase ECG transformer directly opposite boundary.',
    },
    media: [
      {
        id: 'm11',
        property_id: 'a0000000-0000-0000-0000-000000000005',
        file_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
    ],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000006',
    reference_code: 'IH-TK-0533',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Green Valley Serviced Acreage',
    description: 'Lush residential land parcel in Fijai, Takoradi. Gentle 2% slope with red laterite compact subsoil, ready for immediate foundation casting. Fully accessible via 40ft cleared community road.',
    property_type: 'land',
    listing_type: 'sale',
    status: 'available',
    price: 320000,
    currency: 'GHS',
    city: 'Takoradi',
    neighborhood: 'Fijai',
    latitude: 4.931200,
    longitude: -1.742000,
    is_featured: false,
    verified_at: '2024-01-25T11:00:00Z',
    created_at: '2024-01-20T10:00:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000006',
      plot_dimensions: '80 x 100 ft (0.18 Acre / 740 m²)',
      floor_area_sqm: null,
      bedrooms: null,
      bathrooms: null,
      title_status: 'Valid Indenture & GhIS Cadastral Sheet',
      survey_notes: 'Pillar Zone Fijai Block 4B. Boundary points P1 through P4 checked. Well-graded terrain with quick connection to Takoradi central corridor.',
    },
    media: [
      {
        id: 'm12',
        property_id: 'a0000000-0000-0000-0000-000000000006',
        file_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
    ],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000007',
    reference_code: 'IH-AIR-0309',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Airport Residential 3-Bed Penthouse',
    description: 'High-end designer penthouse apartment in Airport Residential Area. 3 ensuite bedrooms, private terrace, backup power & treated borehole water. Currently under formal acquisition escrow.',
    property_type: 'apartment',
    listing_type: 'sale',
    status: 'under_offer',
    price: 5100000,
    currency: 'GHS',
    city: 'Accra',
    neighborhood: 'Airport Residential',
    latitude: 5.602500,
    longitude: -0.181200,
    is_featured: false,
    verified_at: '2024-01-12T09:00:00Z',
    created_at: '2024-01-05T13:00:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000007',
      plot_dimensions: '240 m² Penthouse Floorplan',
      floor_area_sqm: 240,
      bedrooms: 3,
      bathrooms: 3.5,
      title_status: 'Sectional Title & Leasehold Indenture',
      survey_notes: 'Strata title verification confirmed with sectional plan lodged at Accra Land Title Registry. Dedicated 2-car covered parking.',
    },
    media: [
      {
        id: 'm13',
        property_id: 'a0000000-0000-0000-0000-000000000007',
        file_url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
    ],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000008',
    reference_code: 'IH-ABU-0010',
    owner_id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Aburi Hills Eco-Retreat Villa',
    description: 'Serene mountainside getaway perched on the Aburi ridge overlooking Greater Accra. Handcrafted stonework, solar microgrid, and mature organic citrus orchard. Conveyance finalized and archived to deeds registry.',
    property_type: 'house',
    listing_type: 'sale',
    status: 'sold_out',
    price: 3600000,
    currency: 'GHS',
    city: 'Accra',
    neighborhood: 'Aburi Hills',
    latitude: 5.845000,
    longitude: -0.175000,
    is_featured: false,
    verified_at: '2023-12-05T15:45:00Z',
    created_at: '2023-11-20T16:00:00Z',
    specs: {
      property_id: 'a0000000-0000-0000-0000-000000000008',
      plot_dimensions: '150 x 150 ft (0.51 Acre / 2100 m²)',
      floor_area_sqm: 380,
      bedrooms: 4,
      bathrooms: 4.0,
      title_status: 'Closed Conveyance Archive',
      survey_notes: 'Historic hills plot with terraced landscaping and registered perimeter deed.',
    },
    media: [
      {
        id: 'm14',
        property_id: 'a0000000-0000-0000-0000-000000000008',
        file_url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        media_type: 'photo',
        is_cover: true,
        sort_order: 1,
      },
    ],
  },
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-1',
    property_id: 'a0000000-0000-0000-0000-000000000001',
    property_ref: 'IH-TK-0418',
    property_title: 'Serviced Residential Plot — Anaji Choice',
    customer_id: 'c0000000-0000-0000-0000-000000000003',
    customer_name: 'Samuel Osei-Bonsu',
    customer_phone: '+233241234567',
    customer_email: 'samuel.osei@diasporainvest.co.uk',
    preferred_date: '2026-11-28',
    inspection_format: 'in_person',
    status: 'new',
    created_at: '2026-11-20T14:20:00Z',
  },
  {
    id: 'inq-2',
    property_id: 'a0000000-0000-0000-0000-000000000002',
    property_ref: 'IH-ACC-0842',
    property_title: 'Contemporary 4-Bedroom Villa',
    customer_id: null,
    customer_name: 'Kofi Mensah Addo',
    customer_phone: '+233509876543',
    customer_email: 'kofi.addo@ghanafirms.com',
    preferred_date: '2026-12-02',
    inspection_format: 'live_video',
    status: 'contacted',
    created_at: '2026-11-19T10:15:00Z',
  },
  {
    id: 'inq-3',
    property_id: 'a0000000-0000-0000-0000-000000000005',
    property_ref: 'IH-CAN-1102',
    property_title: 'Cantonments Prime Commercial Plot',
    customer_id: null,
    customer_name: 'Consortium Apex Capital',
    customer_phone: '+233244112233',
    customer_email: 'investments@apexgh.com',
    preferred_date: '2026-11-30',
    inspection_format: 'in_person',
    status: 'viewing_scheduled',
    created_at: '2026-11-18T16:45:00Z',
  },
];

export const INITIAL_PROFILES: Profile[] = [
  {
    id: 'c0000000-0000-0000-0000-000000000001',
    full_name: 'Ing. Kwame Mensah',
    phone_whatsapp: '+233244567890',
    email: 'kwame.mensah@cadastre.impacthaven.com',
    role: 'admin',
    created_at: '2023-01-01T00:00:00Z',
  },
  {
    id: 'c0000000-0000-0000-0000-000000000002',
    full_name: 'Nana Yaw Boateng',
    phone_whatsapp: '+233201234567',
    email: 'nana.boateng@example.com',
    role: 'owner',
    created_at: '2023-04-10T00:00:00Z',
  },
  {
    id: 'c0000000-0000-0000-0000-000000000003',
    full_name: 'Dr. Akosua Serwaa',
    phone_whatsapp: '+233249876543',
    email: 'akosua.serwaa@example.com',
    role: 'customer',
    created_at: '2023-08-15T00:00:00Z',
  },
];

// In-Memory Storage Cache for reactive browser experience
class DataStore {
  private properties: PropertyWithDetails[] = [...INITIAL_PROPERTIES];
  private inquiries: Inquiry[] = [...INITIAL_INQUIRIES];
  private profiles: Profile[] = [...INITIAL_PROFILES];

  constructor() {
    if (typeof window !== 'undefined') {
      const savedProps = localStorage.getItem('impact_haven_properties');
      if (savedProps) {
        try {
          this.properties = JSON.parse(savedProps);
        } catch {
          // ignore error
        }
      }
      const savedInqs = localStorage.getItem('impact_haven_inquiries');
      if (savedInqs) {
        try {
          this.inquiries = JSON.parse(savedInqs);
        } catch {
          // ignore error
        }
      }
    }
  }

  private persist() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('impact_haven_properties', JSON.stringify(this.properties));
      localStorage.setItem('impact_haven_inquiries', JSON.stringify(this.inquiries));
    }
  }

  async getProperties(filters?: Partial<FilterState>): Promise<PropertyWithDetails[]> {
    let result: PropertyWithDetails[] = [...this.properties];

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('properties')
          .select('*, specs:property_specs(*), media:property_media(*)');

        if (error) {
          console.warn(
            '[DataStore] Supabase properties query failed, falling back to local sample data:',
            error.message,
            error
          );
        } else if (data && data.length > 0) {
          result = data.map((item: any) => ({
            ...item,
            specs: Array.isArray(item.specs) ? item.specs[0] : item.specs ?? undefined,
            media: Array.isArray(item.media) ? item.media : [],
          }));
        }
      } catch (err) {
        console.warn(
          '[DataStore] Supabase properties fetch threw an error, falling back to local sample data:',
          err
        );
      }
    }

    if (filters) {
      if (filters.q) {
        const query = filters.q.toLowerCase().trim();
        result = result.filter(
          p =>
            p.title.toLowerCase().includes(query) ||
            p.neighborhood.toLowerCase().includes(query) ||
            p.city.toLowerCase().includes(query) ||
            p.reference_code.toLowerCase().includes(query)
        );
      }

      if (filters.neighborhood) {
        const hood = filters.neighborhood.toLowerCase();
        result = result.filter(
          p =>
            p.neighborhood.toLowerCase().includes(hood) ||
            p.city.toLowerCase().includes(hood)
        );
      }

      if (filters.propertyType && filters.propertyType !== 'all') {
        result = result.filter(p => p.property_type === filters.propertyType);
      }

      if (filters.listingType && filters.listingType !== 'all') {
        result = result.filter(p => p.listing_type === filters.listingType);
      }

      if (!filters.showSoldOut) {
        result = result.filter(p => p.status !== 'sold_out');
      }

      if (filters.priceRange && filters.priceRange !== 'all') {
        if (filters.priceRange === 'under_500k') {
          result = result.filter(p => p.price < 500000);
        } else if (filters.priceRange === '500k_1m') {
          result = result.filter(p => p.price >= 500000 && p.price <= 1000000);
        } else if (filters.priceRange === '1m_3m') {
          result = result.filter(p => p.price >= 1000000 && p.price <= 3000000);
        } else if (filters.priceRange === 'above_3m') {
          result = result.filter(p => p.price > 3000000);
        }
      }

      if (filters.sortBy === 'price_asc') {
        result.sort((a, b) => a.price - b.price);
      } else if (filters.sortBy === 'price_desc') {
        result.sort((a, b) => b.price - a.price);
      } else {
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      }
    }

    return result;
  }

  async getFeaturedProperties(): Promise<PropertyWithDetails[]> {
    const all = await this.getProperties();
    const featured = all.filter(p => p.is_featured);
    return featured.length > 0 ? featured : INITIAL_PROPERTIES.filter(p => p.is_featured);
  }

  async getPropertyByReference(refCode: string): Promise<PropertyWithDetails | null> {
    const all = await this.getProperties();
    const found = all.find(p => p.reference_code.toLowerCase() === refCode.toLowerCase());
    return found || null;
  }

  async createProperty(data: {
    title: string;
    description: string;
    property_type: any;
    listing_type?: any;
    price: number;
    city: string;
    neighborhood: string;
    latitude?: number;
    longitude?: number;
    plot_dimensions?: string;
    owner_name?: string;
    owner_phone?: string;
    owner_email?: string;
  }): Promise<PropertyWithDetails> {
    const cityPrefix = data.city.toLowerCase().includes('tako') ? 'TK' : 'ACC';
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const reference_code = `IH-${cityPrefix}-${randomDigits}`;

    const newProperty: PropertyWithDetails = {
      id: `prop-${Date.now()}`,
      reference_code,
      title: data.title,
      description: data.description,
      property_type: data.property_type,
      listing_type: data.listing_type || 'sale',
      status: 'pending_survey',
      price: data.price,
      currency: 'GHS',
      city: data.city,
      neighborhood: data.neighborhood,
      latitude: data.latitude || (data.city.toLowerCase().includes('tako') ? 4.9387 : 5.6512),
      longitude: data.longitude || (data.city.toLowerCase().includes('tako') ? -1.7491 : -0.1472),
      is_featured: false,
      verified_at: null,
      created_at: new Date().toISOString(),
      specs: {
        property_id: `prop-${Date.now()}`,
        plot_dimensions: data.plot_dimensions || '70 x 100 ft',
        title_status: 'Pending GhIS On-Site Survey Verification',
        survey_notes: 'Owner submission pending cadastral field team assignment.',
      },
      media: [
        {
          id: `m-${Date.now()}`,
          property_id: `prop-${Date.now()}`,
          file_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
          media_type: 'photo',
          is_cover: true,
          sort_order: 1,
        },
      ],
    };

    this.properties.unshift(newProperty);
    this.persist();
    return newProperty;
  }

  async updateProperty(
    id: string,
    updates: Partial<PropertyWithDetails>
  ): Promise<PropertyWithDetails | null> {
    const index = this.properties.findIndex(p => p.id === id);
    if (index === -1) return null;

    // Check verification gate constraint if changing to available
    if (updates.status === 'available' && !this.properties[index].verified_at && !updates.verified_at) {
      updates.verified_at = new Date().toISOString();
    }

    const updated = {
      ...this.properties[index],
      ...updates,
      specs: {
        ...this.properties[index].specs,
        ...updates.specs,
      } as any,
    };

    this.properties[index] = updated;
    this.persist();
    return updated;
  }

  async createInquiry(data: {
    property_id: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string;
    preferred_date?: string;
    inspection_format?: 'in_person' | 'live_video';
  }): Promise<Inquiry> {
    const prop = this.properties.find(p => p.id === data.property_id);
    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      property_id: data.property_id,
      property_ref: prop?.reference_code,
      property_title: prop?.title,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email,
      preferred_date: data.preferred_date || null,
      inspection_format: data.inspection_format || 'in_person',
      status: 'new',
      created_at: new Date().toISOString(),
    };

    this.inquiries.unshift(newInquiry);
    this.persist();
    return newInquiry;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return [...this.inquiries];
  }

  async updateInquiryStatus(id: string, status: any): Promise<boolean> {
    const found = this.inquiries.find(i => i.id === id);
    if (found) {
      found.status = status;
      this.persist();
      return true;
    }
    return false;
  }

  async getProfiles(): Promise<Profile[]> {
    return [...this.profiles];
  }
}

export const store = new DataStore();
