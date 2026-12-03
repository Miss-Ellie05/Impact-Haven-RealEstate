'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Bed,
  Bath,
  Maximize,
  ArrowRight,
  Eye,
  Camera,
  Scale,
  Award,
  ChevronRight,
  Building,
  Home as HomeIcon,
  Share2,
  Check,
} from 'lucide-react';
import { store, INITIAL_PROPERTIES } from '@/lib/data/store';
import { PropertyWithDetails } from '@/types';
import { FadeUp, StaggerGrid, StaggerItem } from '@/components/ui/MotionPrimitives';

const NEIGHBORHOODS = [
  {
    name: 'Anaji, Takoradi',
    region: 'Takoradi',
    count: '12 VERIFIED LISTINGS',
    tagline: "Western Region's Premier Family Enclave",
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Beach Road, Takoradi',
    region: 'Takoradi',
    count: '8 VERIFIED LISTINGS',
    tagline: 'Commercial Beachfront & Coastal Luxury Parcels',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Airport Ridge, Takoradi',
    region: 'Takoradi',
    count: '14 VERIFIED LISTINGS',
    tagline: 'Secured Residential Ridges & Executive Villas',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'East Legon, Accra',
    region: 'Accra',
    count: '21 VERIFIED LISTINGS',
    tagline: 'Vibrant High-Yield Luxury Living',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Fijai, Takoradi',
    region: 'Takoradi',
    count: '9 VERIFIED LISTINGS',
    tagline: 'Expanding Green Parcels & Executive Homes',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cantonments, Accra',
    region: 'Accra',
    count: '16 VERIFIED LISTINGS',
    tagline: 'Diplomatic Ambience & Ultra-Prime Gated Domains',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  },
];

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'sale' | 'land' | 'rent'>('all');
  const [featuredProperties, setFeaturedProperties] = useState<PropertyWithDetails[]>(() =>
    INITIAL_PROPERTIES.filter((p) => p.is_featured)
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    store
      .getFeaturedProperties()
      .then((props) => {
        if (props.length > 0) {
          setFeaturedProperties(props);
        }
      })
      .catch((err) => {
        console.warn('[HomePage] Failed to load featured properties, keeping sample data:', err);
      });
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    }
    if (activeTab === 'sale') params.set('type', 'sale');
    if (activeTab === 'rent') params.set('type', 'rent');
    if (activeTab === 'land') params.set('propType', 'land');
    router.push(`/explore?${params.toString()}`);
  };

  const handleShare = (e: React.MouseEvent, prop: PropertyWithDetails) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(`${window.location.origin}/properties/${prop.reference_code}`);
      setCopiedId(prop.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Daylight Hero Section */}
      <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center overflow-hidden">
        {/* Architectural Photo Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85')",
          }}
        >
          {/* Subtle dark gradient overlay to ensure perfect contrast matching design */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/50 to-slate-900/40" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
          {/* Cadastral Jurisdiction Pill */}
          <FadeUp immediate delay={0}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-white text-xs font-bold tracking-wider uppercase mb-6 shadow-lg">
              <span>🇬🇭</span>
              <span>Accra & Takoradi Cadastral Survey Jurisdiction</span>
            </div>
          </FadeUp>

          {/* Stacked Headline */}
          <FadeUp immediate delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] max-w-3xl">
              Land. Homes. <br />
              <span className="text-emerald-400 drop-shadow-[0_2px_12px_rgba(52,211,153,0.4)]">
                Verified.
              </span>
            </h1>
          </FadeUp>

          <FadeUp immediate delay={0.2}>
            <p className="mt-5 text-base sm:text-xl text-slate-200 max-w-2xl font-normal leading-relaxed drop-shadow">
              Physically surveyed, title-audited, and photographed on-site by our licensed liaison team — zero fake listings.
            </p>
          </FadeUp>

          {/* Quick filter pills & Rounded Search Bar */}
          <FadeUp immediate delay={0.3} className="w-full flex flex-col items-center">
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'all'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur'
                }`}
              >
                VIEW PROPERTIES
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('sale')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'sale'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur'
                }`}
              >
                For Sale
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('land')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'land'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur'
                }`}
              >
                Verified Land
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('rent')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'rent'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur'
                }`}
              >
                Rentals
              </button>
            </div>

            {/* Rounded Search Bar with focus ring expansion */}
            <form
              onSubmit={handleSearch}
              className="mt-6 w-full max-w-2xl bg-white rounded-full p-2 pl-6 shadow-2xl flex items-center justify-between gap-3 border border-gray-100 transition-all duration-300 focus-within:ring-4 focus-within:ring-blue-500/20 focus-within:border-blue-500"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter a neighborhood, city, property type, or REF ID..."
                  className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base font-normal focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-12 h-12 rounded-full bg-slate-950 hover:bg-blue-600 text-white flex items-center justify-center flex-shrink-0 transition-colors shadow-md"
                title="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>
          </FadeUp>

          {/* Trust Checkmarks Strip */}
          <FadeUp immediate delay={0.35}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-300 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                100% Boundary GPS Checked
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Titled and Notarially Verified
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Direct Respect Escrow Ready
              </span>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 2. Neighborhood Discovery Strip */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                Focus Jurisdictions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
                Find the Neighborhood For You
              </h2>
              <p className="mt-3 text-slate-500 text-sm sm:text-base">
                Explore sovereign territories where our surveyor network has audited active land parcels and luxury residences.
              </p>
            </div>
          </FadeUp>

          {/* 2x3 Grid with subtle 60ms cascade */}
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEIGHBORHOODS.map((hood, idx) => (
              <StaggerItem key={idx}>
                <Link
                  href={`/explore?neighborhood=${encodeURIComponent(hood.name.split(',')[0])}`}
                  className="group relative h-64 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 block"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    style={{ backgroundImage: `url('${hood.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-white/20 backdrop-blur-md text-white border border-white/20">
                      {hood.count}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-emerald-300 transition-all duration-300 group-hover:-translate-y-0.5">
                      {hood.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-1">{hood.tagline}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-12 text-center">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-950 hover:bg-slate-900 text-white font-semibold text-sm shadow-md hover:gap-3 transition-all"
            >
              <span>View All Neighborhoods</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured Strip: Inspected & Documented This Week */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 uppercase tracking-widest bg-emerald-100/70 px-3 py-1 rounded-full mb-3">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Cadastral Archive
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Inspected & Documented This Week
                </h2>
                <p className="mt-2 text-slate-500 text-sm max-w-xl">
                  Every listing below features full boundary coordinates, drone topography, and on-site verified video surveys.
                </p>
              </div>

              <Link
                href="/explore?neighborhood=Accra"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 group"
              >
                <span>View Portfolio in Greater Accra Portfolio</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeUp>

          {/* Cards Grid with Stagger */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.slice(0, 3).map((property) => {
              const isSoldOut = property.status === 'sold_out';
              const coverImg =
                property.media.find((m) => m.is_cover)?.file_url || property.media[0]?.file_url;
              const usdPrice = Math.round(property.price / 12);
              const isCopied = copiedId === property.id;

              return (
                <StaggerItem key={property.id}>
                  <div
                    className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 border border-gray-200/80 flex flex-col h-full ${
                      isSoldOut ? 'bg-slate-50/70' : ''
                    }`}
                  >
                    {/* Photo with Overlay Badges */}
                    <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                      <img
                        src={coverImg}
                        alt={property.title}
                        className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
                          isSoldOut
                            ? 'grayscale group-hover:grayscale-[60%]'
                            : ''
                        }`}
                      />

                      {/* Watermark Overlay for Sold Out */}
                      {isSoldOut && (
                        <div className="absolute inset-0 archive-watermark flex items-center justify-center pointer-events-none">
                          <span className="font-extrabold text-3xl text-slate-700/40 tracking-widest uppercase rotate-[-15deg] select-none border-2 border-slate-700/30 px-6 py-2 rounded-xl">
                            ARCHIVE
                          </span>
                        </div>
                      )}

                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        {isSoldOut ? (
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-white shadow-md">
                            SOLD OUT
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-md flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            VERIFIED + SURVEYED
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-slate-900/80 backdrop-blur text-white shadow">
                          REF: {property.reference_code}
                        </span>
                      </div>

                      {/* Share Button Feedback */}
                      <div className="absolute top-3 right-3">
                        <button
                          type="button"
                          onClick={(e) => handleShare(e, property)}
                          className="relative w-8 h-8 rounded-full bg-white/90 backdrop-blur hover:bg-white text-slate-700 hover:text-blue-600 flex items-center justify-center shadow-md transition-colors"
                          title="Share listing link"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isCopied ? (
                              <motion.span
                                key="copied"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.5, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                              >
                                <Check className="w-4 h-4 text-emerald-600" />
                              </motion.span>
                            ) : (
                              <motion.span
                                key="share"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.5, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                              >
                                <Share2 className="w-4 h-4" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </button>
                        {isCopied && (
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            className="absolute -bottom-7 right-0 bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap pointer-events-none"
                          >
                            Copied!
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Pricing */}
                        <div className="flex items-baseline justify-between mb-2">
                          {isSoldOut ? (
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-extrabold text-slate-700">
                                Sold for GHS {property.price.toLocaleString()}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500 bg-slate-200 px-2 py-0.5 rounded">
                                Closed Conveyance
                              </span>
                            </div>
                          ) : (
                            <div>
                              <span className="text-2xl font-extrabold text-slate-900">
                                GHS {property.price.toLocaleString()}
                              </span>
                              <span className="text-xs text-slate-500 ml-2 font-medium">
                                ≈ ${usdPrice.toLocaleString()} USD
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Title & Neighborhood */}
                        <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                          {property.title}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 mb-4">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {property.neighborhood}, {property.city}
                        </p>

                        {/* Specs */}
                        <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100 text-xs text-slate-600 mb-4">
                          {property.specs?.bedrooms ? (
                            <div className="flex items-center gap-1">
                              <Bed className="w-3.5 h-3.5 text-blue-600" />
                              <span>{property.specs.bedrooms} Beds</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1">
                              <Maximize className="w-3.5 h-3.5 text-blue-600" />
                              <span>Plot Size</span>
                            </div>
                          )}

                          {property.specs?.bathrooms ? (
                            <div className="flex items-center gap-1">
                              <Bath className="w-3.5 h-3.5 text-blue-600" />
                              <span>{property.specs.bathrooms} Baths</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1">
                              <Building className="w-3.5 h-3.5 text-blue-600" />
                              <span>Low Density</span>
                            </div>
                          )}

                          <div className="flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="truncate">4 Beacons</span>
                          </div>
                        </div>

                        {/* Cadastral Note Badge */}
                        <div className="bg-slate-50 rounded-xl p-2.5 text-[11px] text-slate-600 font-mono flex items-center gap-2 mb-4 border border-slate-100">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span className="truncate">
                            {property.specs?.title_status || 'CADASTRAL PILLAR CONFIRMED'}
                          </span>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <motion.div whileTap={{ scale: 0.98 }}>
                        <Link
                          href={`/properties/${property.reference_code}`}
                          className={`w-full py-2.5 rounded-xl text-center text-sm font-semibold transition-colors block ${
                            isSoldOut
                              ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                          }`}
                        >
                          {isSoldOut ? 'View Archived Cadastral Record' : 'View Survey Report & Tour'}
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Sovereign Guarantee Section */}
      <section className="py-20 bg-white" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-b from-blue-50/50 via-indigo-50/20 to-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-blue-100 shadow-sm">
            <FadeUp>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest bg-blue-100/70 px-3 py-1 rounded-full">
                  Our Sovereign Guarantee
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4">
                  Surveyed. Verified. Yours.
                </h2>
                <p className="mt-4 text-slate-600 text-base leading-relaxed">
                  The sovereign standard for Ghanaian land and property acquisition. We eliminate the risk of multiple sales, dubious boundaries, and undocumented family claims.
                </p>
              </div>
            </FadeUp>

            {/* 3 Guarantee Cards with Stagger */}
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <StaggerItem>
                <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      GUARANTEE 01
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">
                      Licensed Ground Surveying
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      Every corner beacon and pillar is on-site located by certified GhIS Cadastral Surveyors. Zero approximations on non-final sketches.
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>High-Precision GNSS Hardware</span>
                  </div>
                </div>
              </StaggerItem>

              {/* Card 2 */}
              <StaggerItem>
                <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                      <Camera className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      GUARANTEE 02
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">
                      High-Res Daylight Inspection
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      Zero stock photos or filtered architectural renderings. Our boots-on-the-ground team captures unedited natural daylight photos and 4K perimeter drone video.
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>4K Aerial & Ground Audit</span>
                  </div>
                </div>
              </StaggerItem>

              {/* Card 3 */}
              <StaggerItem>
                <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-5">
                      <Scale className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      GUARANTEE 03
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">
                      Diaspora-Safe Legal Clearing
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      Full Lands Commission search, stool custodian authentication, and escrow disbursement only after legal title conveyance is signed and sealed.
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-purple-700">
                    <CheckCircle2 className="w-4 h-4 text-purple-500" />
                    <span>Government-Title Guarantee</span>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGrid>

            {/* Bottom Property Submission CTA */}
            <FadeUp delay={0.15}>
              <div className="mt-12 bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                    <HomeIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      Have land or a home to list for verification in Ghana?
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Our surveyor team conducts full GPS boundary audits within 72 hours of submission.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto">
                  <motion.div whileTap={{ scale: 0.97 }}>
                    <Link
                      href="/list-with-us"
                      className="inline-block text-center px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
                    >
                      Submit Property
                    </Link>
                  </motion.div>
                  <motion.div whileTap={{ scale: 0.97 }}>
                    <Link
                      href="/#how-it-works"
                      className="inline-block text-center px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-gray-300 hover:bg-slate-50 text-slate-700 transition-colors"
                    >
                      Learn Protocol
                    </Link>
                  </motion.div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
