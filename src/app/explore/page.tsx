'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  SlidersHorizontal,
  MapPin,
  Bed,
  Bath,
  Maximize,
  CheckCircle2,
  Share2,
  Building,
  Columns,
  List as ListIcon,
  Map as MapIcon,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { store } from '@/lib/data/store';
import { PropertyWithDetails, PropertyType, ListingType } from '@/types';
import PropertyMap from '@/components/map/PropertyMap';

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search & Filters State synced with URL
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [neighborhood, setNeighborhood] = useState(searchParams.get('neighborhood') || '');
  const [listingType, setListingType] = useState<ListingType | 'all'>(
    (searchParams.get('type') as any) || 'all'
  );
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>(
    (searchParams.get('propType') as any) || 'all'
  );
  const [priceRange, setPriceRange] = useState<string>('all');
  const [showSoldOut, setShowSoldOut] = useState<boolean>(
    searchParams.get('showSold') === 'true'
  );
  const [sortBy, setSortBy] = useState<'recent' | 'price_asc' | 'price_desc'>('recent');
  const [viewMode, setViewMode] = useState<'split' | 'list' | 'map'>('split');

  // Contextual Filters
  const [bedroomsFilter, setBedroomsFilter] = useState<string>('all');
  const [plotFilter, setPlotFilter] = useState<string>('all');

  // Properties State
  const [properties, setProperties] = useState<PropertyWithDetails[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);
  const [shareCopiedId, setShareCopiedId] = useState<string | null>(null);

  // Load properties from store
  useEffect(() => {
    store
      .getProperties({
        q: query,
        neighborhood,
        listingType,
        propertyType,
        priceRange,
        showSoldOut,
        sortBy,
      })
      .then((data) => {
        let filtered = [...data];
        if (bedroomsFilter !== 'all') {
          const minBeds = parseInt(bedroomsFilter, 10);
          filtered = filtered.filter((p) => (p.specs?.bedrooms || 0) >= minBeds);
        }
        if (plotFilter !== 'all') {
          filtered = filtered.filter((p) =>
            p.specs?.plot_dimensions?.toLowerCase().includes(plotFilter.toLowerCase())
          );
        }
        setProperties(filtered);
      });
  }, [
    query,
    neighborhood,
    listingType,
    propertyType,
    priceRange,
    showSoldOut,
    sortBy,
    bedroomsFilter,
    plotFilter,
  ]);

  const handleClearLocation = () => {
    setNeighborhood('');
    setQuery('');
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete('neighborhood');
    newParams.delete('q');
    router.push(`/explore?${newParams.toString()}`);
  };

  const handleShare = (e: React.MouseEvent, prop: PropertyWithDetails) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/properties/${prop.reference_code}`;
    navigator.clipboard.writeText(url);
    setShareCopiedId(prop.id);
    setTimeout(() => setShareCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col flex-1 w-full bg-slate-50">
      {/* 1. Dynamic Pill Filter Bar */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-gray-200/90 shadow-sm py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
            {/* Location / Search Pill */}
            {(neighborhood || query) ? (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                <MapPin className="w-3.5 h-3.5" />
                <span className="truncate max-w-[150px]">{neighborhood || query}</span>
                <button
                  type="button"
                  onClick={handleClearLocation}
                  className="hover:text-blue-900"
                  title="Clear filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Location or REF..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-full text-xs font-medium border border-gray-300 focus:outline-none focus:border-blue-500 w-36 sm:w-44 bg-slate-50"
                />
              </div>
            )}

            {/* Listing Type Dropdown */}
            <select
              value={listingType}
              onChange={(e) => setListingType(e.target.value as any)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-300 bg-white text-slate-700 hover:border-gray-400 focus:outline-none cursor-pointer"
            >
              <option value="all">All Listings</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>

            {/* Price Range Dropdown */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-300 bg-white text-slate-700 hover:border-gray-400 focus:outline-none cursor-pointer"
            >
              <option value="all">Any Price (GHS)</option>
              <option value="under_500k">Under GHS 500K</option>
              <option value="500k_1m">GHS 500K - GHS 1M</option>
              <option value="1m_3m">GHS 1M - GHS 3M</option>
              <option value="above_3m">Above GHS 3M</option>
            </select>

            {/* Property Type Dropdown */}
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value as any)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-300 bg-white text-slate-700 hover:border-gray-400 focus:outline-none cursor-pointer"
            >
              <option value="all">All Types (Land, Villa, Apt)</option>
              <option value="land">Land Parcels</option>
              <option value="house">Houses & Villas</option>
              <option value="apartment">Apartments</option>
              <option value="commercial">Commercial</option>
            </select>

            {/* Contextual Spec Filter: switches based on Property Type */}
            <AnimatePresence mode="wait">
              {propertyType === 'land' ? (
                <motion.div
                  key="land-spec"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <select
                    value={plotFilter}
                    onChange={(e) => setPlotFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold border border-emerald-300 bg-emerald-50/70 text-emerald-800 focus:outline-none cursor-pointer"
                  >
                    <option value="all">Plot Dimensions (All)</option>
                    <option value="70 x 100">70 x 100 ft</option>
                    <option value="100 x 100">100 x 100 ft</option>
                    <option value="Acre">0.3+ Acre</option>
                  </select>
                </motion.div>
              ) : propertyType === 'house' || propertyType === 'apartment' ? (
                <motion.div
                  key="house-spec"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <select
                    value={bedroomsFilter}
                    onChange={(e) => setBedroomsFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold border border-blue-300 bg-blue-50/70 text-blue-800 focus:outline-none cursor-pointer"
                  >
                    <option value="all">Beds & Baths (Any)</option>
                    <option value="3">3+ Bedrooms</option>
                    <option value="4">4+ Bedrooms</option>
                    <option value="5">5+ Bedrooms</option>
                  </select>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Show Sold Out Toggle */}
            <label className="inline-flex items-center gap-2 cursor-pointer ml-1 text-xs font-semibold text-slate-600 select-none">
              <input
                type="checkbox"
                checked={showSoldOut}
                onChange={(e) => setShowSoldOut(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
              />
              <span>Show Sold Out</span>
            </label>
          </div>

          {/* Right: Sort & View Mode Switcher */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
              <span className="font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="recent">Recently Inspected</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>

            {/* View Mode Buttons */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'split'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Split List & Map"
              >
                <Columns className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Split</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="List Only"
              >
                <ListIcon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">List</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'map'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Map Only"
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Map</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Bounded Split View: Strictly between Filter Bar and Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex-1">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Showing <span className="font-extrabold text-slate-900">{properties.length}</span> Verified Ghanaian Properties
          </p>
          {neighborhood && (
            <span className="text-xs text-blue-600 font-semibold">
              Region filter active: {neighborhood}
            </span>
          )}
        </div>

        {viewMode === 'map' ? (
          /* Full Map View */
          <div className="w-full h-[680px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <PropertyMap
              properties={properties}
              selectedPropertyId={selectedPropertyId}
              hoveredPropertyId={hoveredPropertyId}
              onSelectProperty={(id) => setSelectedPropertyId(id)}
            />
          </div>
        ) : viewMode === 'list' ? (
          /* Full Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                isSelected={selectedPropertyId === prop.id}
                onSelect={() => setSelectedPropertyId(prop.id)}
                onHover={(hovered) => setHoveredPropertyId(hovered ? prop.id : null)}
                onShare={(e) => handleShare(e, prop)}
                isCopied={shareCopiedId === prop.id}
              />
            ))}
          </div>
        ) : (
          /* Split View (Left 55% List, Right 45% Sticky Bounded Map) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 55%: Scrollable 2-column property list */}
            <div className="lg:col-span-7">
              {properties.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-gray-200">
                  <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-base font-bold text-slate-800">No properties matched your criteria</h3>
                  <p className="text-xs text-slate-500 mt-1 mb-4">
                    Try adjusting your price range, property type, or location filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearLocation}
                    className="px-4 py-2 text-xs font-semibold bg-blue-600 text-white rounded-full hover:bg-blue-700"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {properties.map((prop) => (
                    <PropertyCard
                      key={prop.id}
                      property={prop}
                      isSelected={selectedPropertyId === prop.id}
                      onSelect={() => setSelectedPropertyId(prop.id)}
                      onHover={(hovered) => setHoveredPropertyId(hovered ? prop.id : null)}
                      onShare={(e) => handleShare(e, prop)}
                      isCopied={shareCopiedId === prop.id}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right 45%: Sticky Interactive Leaflet Map strictly bounded (no CSS transform) */}
            <div className="hidden lg:block lg:col-span-5 sticky top-[148px] h-[calc(100vh-180px)] min-h-[500px] max-h-[760px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <PropertyMap
                properties={properties}
                selectedPropertyId={selectedPropertyId}
                hoveredPropertyId={hoveredPropertyId}
                onSelectProperty={(id) => {
                  setSelectedPropertyId(id);
                  const el = document.getElementById(`property-card-${id}`);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PropertyCard({
  property,
  isSelected,
  onSelect,
  onHover,
  onShare,
  isCopied,
}: {
  property: PropertyWithDetails;
  isSelected: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
  onShare: (e: React.MouseEvent) => void;
  isCopied: boolean;
}) {
  const isSoldOut = property.status === 'sold_out';
  const coverImg =
    property.media.find((m) => m.is_cover)?.file_url || property.media[0]?.file_url;
  const usdPrice = Math.round(property.price / 12);

  return (
    <motion.div
      layout
      id={`property-card-${property.id}`}
      onClick={onSelect}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between cursor-pointer ${
        isSelected
          ? 'border-blue-600 ring-2 ring-blue-500/30 shadow-lg'
          : 'border-gray-200/90 hover:border-gray-300'
      } ${isSoldOut ? 'sold-out-card bg-slate-50/70' : ''}`}
    >
      <div>
        {/* Cover Photo with Badges */}
        <div className="relative h-44 w-full overflow-hidden">
          <img
            src={coverImg}
            alt={property.title}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
              isSoldOut ? 'sold-out-img grayscale group-hover:grayscale-[60%]' : ''
            }`}
          />

          {isSoldOut && (
            <div className="absolute inset-0 archive-watermark flex items-center justify-center">
              <span className="font-extrabold text-xl text-slate-700/50 tracking-widest uppercase rotate-[-12deg] select-none border border-slate-700/30 px-3 py-1 rounded-lg">
                SOLD OUT
              </span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            {isSoldOut ? (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 text-white shadow">
                Sold Out
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white shadow flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Verified
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-900/80 backdrop-blur text-white shadow">
              {property.reference_code}
            </span>
          </div>

          {/* Share Button with Morph & Tooltip */}
          <div className="absolute top-2.5 right-2.5">
            <button
              type="button"
              onClick={onShare}
              className="relative w-7 h-7 rounded-full bg-white/90 backdrop-blur hover:bg-white text-slate-700 hover:text-blue-600 flex items-center justify-center shadow transition-colors"
              title="Copy link"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isCopied ? (
                  <motion.div
                    key="copied"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="share"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            <AnimatePresence>
              {isCopied && (
                <motion.span
                  initial={{ opacity: 0, y: 4, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 2, scale: 0.9 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-8 px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-900 text-white shadow-lg pointer-events-none whitespace-nowrap z-30"
                >
                  Copied!
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Price */}
          <div className="mb-1">
            {isSoldOut ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-600">
                  Sold for GHS {property.price.toLocaleString()}
                </span>
                <span className="text-[9px] font-semibold text-slate-500 bg-slate-200 px-1.5 py-0.2 rounded">
                  Deed Closed
                </span>
              </div>
            ) : (
              <div>
                <span className="text-lg font-black text-slate-900">
                  GHS {property.price.toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-500 ml-1.5 font-medium">
                  ≈ ${usdPrice.toLocaleString()} USD
                </span>
              </div>
            )}
          </div>

          <h4 className="text-sm font-bold text-slate-900 line-clamp-1 hover:text-blue-600 transition-colors">
            {property.title}
          </h4>
          <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 mb-2.5">
            <MapPin className="w-3 h-3 text-slate-400" />
            {property.neighborhood}, {property.city}
          </p>

          {/* Key Specs */}
          <div className="grid grid-cols-3 gap-1 py-2 border-t border-gray-100 text-[11px] text-slate-600">
            {property.specs?.bedrooms ? (
              <div className="flex items-center gap-1 truncate">
                <Bed className="w-3 h-3 text-blue-600 flex-shrink-0" />
                <span className="truncate">{property.specs.bedrooms} Beds</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 truncate">
                <Maximize className="w-3 h-3 text-blue-600 flex-shrink-0" />
                <span className="truncate">Plot Size</span>
              </div>
            )}

            {property.specs?.bathrooms ? (
              <div className="flex items-center gap-1 truncate">
                <Bath className="w-3 h-3 text-blue-600 flex-shrink-0" />
                <span className="truncate">{property.specs.bathrooms} Baths</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 truncate">
                <Building className="w-3 h-3 text-blue-600 flex-shrink-0" />
                <span className="truncate">Serviced</span>
              </div>
            )}

            <div className="flex items-center gap-1 truncate">
              <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
              <span className="truncate">GhIS Verified</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 pt-1">
        <Link
          href={`/properties/${property.reference_code}`}
          className={`w-full py-2 rounded-xl text-center text-xs font-bold transition-colors block ${
            isSoldOut
              ? 'bg-slate-200 hover:bg-slate-300 text-slate-700'
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
          }`}
        >
          {isSoldOut ? 'View Cadastral Archive' : 'View Verification Report'}
        </Link>
      </div>
    </motion.div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading Explore...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
