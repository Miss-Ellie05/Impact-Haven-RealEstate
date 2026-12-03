export type UserRole = 'customer' | 'owner' | 'surveyor' | 'admin';
export type PropertyType = 'land' | 'apartment' | 'house' | 'commercial';
export type ListingType = 'sale' | 'rent';
export type PropertyStatus = 'pending_survey' | 'surveyed_draft' | 'available' | 'under_offer' | 'sold_out';
export type InquiryStatus = 'new' | 'contacted' | 'viewing_scheduled' | 'closed';

export interface Profile {
  id: string;
  full_name: string;
  phone_whatsapp?: string;
  email: string;
  role: UserRole;
  created_at?: string;
}

export interface PropertySpecs {
  property_id: string;
  plot_dimensions: string;
  floor_area_sqm?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  title_status: string;
  survey_notes: string;
}

export interface PropertyMedia {
  id: string;
  property_id: string;
  file_url: string;
  media_type: 'photo' | 'site_plan';
  is_cover: boolean;
  sort_order: number;
}

export interface Property {
  id: string;
  reference_code: string;
  owner_id?: string | null;
  title: string;
  description: string;
  property_type: PropertyType;
  listing_type: ListingType;
  status: PropertyStatus;
  price: number;
  currency: string;
  city: string;
  neighborhood: string;
  latitude: number;
  longitude: number;
  is_featured: boolean;
  verified_at?: string | null;
  created_at: string;
}

export interface PropertyWithDetails extends Property {
  specs?: PropertySpecs;
  media: PropertyMedia[];
}

export interface Inquiry {
  id: string;
  property_id: string;
  customer_id?: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  preferred_date?: string | null;
  inspection_format?: 'in_person' | 'live_video';
  status: InquiryStatus;
  created_at: string;
  property_ref?: string;
  property_title?: string;
}

export interface FilterState {
  q: string;
  listingType: ListingType | 'all';
  propertyType: PropertyType | 'all';
  priceRange: string;
  minBedrooms?: number;
  minBathrooms?: number;
  plotSize?: string;
  titleStatus?: string;
  showSoldOut: boolean;
  neighborhood?: string;
  sortBy: 'recent' | 'price_asc' | 'price_desc';
  viewMode: 'split' | 'list' | 'map';
}
