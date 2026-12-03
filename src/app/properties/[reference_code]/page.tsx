'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Calendar,
  Share2,
  Bookmark,
  Printer,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  Download,
  AlertCircle,
  Clock,
  Phone,
  Video,
  UserCheck,
  Check,
  X,
  FileText,
} from 'lucide-react';
import { store } from '@/lib/data/store';
import { PropertyWithDetails } from '@/types';
import DetailMap from '@/components/map/DetailMap';

export default function PropertyDetailPage() {
  const params = useParams();
  const refCode = params?.reference_code as string;

  const [property, setProperty] = useState<PropertyWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  // Keyboard navigation for gallery lightbox
  useEffect(() => {
    if (!galleryModalOpen || !property) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGalleryModalOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev + 1) % property.media.length);
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev - 1 + property.media.length) % property.media.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [galleryModalOpen, property]);

  // Inspection Form State
  const [fullName, setFullName] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [format, setFormat] = useState<'in_person' | 'live_video'>('in_person');
  const [submittingInquiry, setSubmittingInquiry] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);

  useEffect(() => {
    if (!refCode) return;
    store.getPropertyByReference(refCode).then((prop) => {
      setProperty(prop);
      setLoading(false);
    });
  }, [refCode]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property || !fullName || !whatsappPhone || !email) return;

    setSubmittingInquiry(true);
    await store.createInquiry({
      property_id: property.id,
      customer_name: fullName,
      customer_phone: `+233${whatsappPhone.replace(/^0+/, '')}`,
      customer_email: email,
      preferred_date: preferredDate,
      inspection_format: format,
    });
    setSubmittingInquiry(false);
    setInquirySuccess(true);
  };

  if (loading) {
    return (
      <div className="min-h-[500px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Cadastral Dossier...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Property Dossier Not Found</h2>
        <p className="text-slate-500 mt-2 mb-6">
          The reference code <code className="bg-slate-100 px-2 py-1 rounded">{refCode}</code> could not be found.
        </p>
        <Link
          href="/explore"
          className="inline-flex items-center px-5 py-2.5 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700"
        >
          Return to Explore
        </Link>
      </div>
    );
  }

  const isSoldOut = property.status === 'sold_out';
  const usdPrice = Math.round(property.price / 12);
  const photos = property.media;
  const coverPhoto = photos.find((p) => p.is_cover)?.file_url || photos[0]?.file_url;
  const secondaryPhotos = photos.slice(1);

  return (
    <div className="bg-slate-50/60 pb-20">
      {/* Top Header & Breadcrumb */}
      <div className="bg-white border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Link href="/explore" className="hover:text-blue-600">Properties</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span>{property.city.includes('Tako') ? 'Western Region' : 'Greater Accra'}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span>{property.city}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-800 font-bold">{property.neighborhood}</span>
            </nav>

            {/* Dossier Reference & Status Badge */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                DOSSIER REF: {property.reference_code}
              </span>
              {isSoldOut ? (
                <span className="text-xs font-bold text-white bg-slate-800 px-3 py-1 rounded-full shadow-sm">
                  ARCHIVED DEED • SOLD OUT
                </span>
              ) : (
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1.5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  ACTIVE INVENTORY
                </span>
              )}
            </div>
          </div>

          {/* Verification Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5" />
              GhIS CERTIFIED CADASTRE • GPS MAPPED
            </span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              Surveyed Nov 2023 by Licensed GhIS Cadastral Surveyor
            </span>
          </div>

          {/* Title & Actions Bar */}
          <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                {property.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>
                  {property.neighborhood} Residential Enclave, {property.city}, Ghana • Accra Datum (WGS84 Coordinates: {property.latitude.toFixed(4)}°N, {Math.abs(property.longitude).toFixed(4)}°W)
                </span>
              </p>
            </div>

            {/* Actions: Share, Save, Print */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Cadastre Dossier</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Share Toast */}
      <AnimatePresence>
        {shareToast && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Dossier link copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Asymmetric 3-Photo Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
          {/* Main Large Photo (Left 8 Cols) */}
          <div
            onClick={() => setGalleryModalOpen(true)}
            className={`lg:col-span-8 relative h-[360px] sm:h-[460px] rounded-3xl overflow-hidden cursor-pointer group shadow-sm ${
              isSoldOut ? 'sold-out-card' : ''
            }`}
          >
            <img
              src={coverPhoto}
              alt={property.title}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                isSoldOut ? 'sold-out-img' : ''
              }`}
            />
            {isSoldOut && (
              <div className="absolute inset-0 archive-watermark flex items-center justify-center">
                <span className="font-extrabold text-4xl text-slate-700/50 tracking-widest uppercase rotate-[-12deg] select-none border-2 border-slate-700/40 px-6 py-2 rounded-xl">
                  ARCHIVED DEED
                </span>
              </div>
            )}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md text-white p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-600 text-white uppercase">
                  Ground View • Parcel Frontage
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-600 text-white uppercase">
                  Surveyor In Focus
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-200">
                {property.specs?.survey_notes || 'Parcel Boundary Point P1 to P2: Cleared, pegged, and direct vehicular access frontage.'}
              </p>
            </div>
          </div>

          {/* Secondary Stacked Photos (Right 4 Cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            {secondaryPhotos.slice(0, 2).map((photo, index) => (
              <div
                key={photo.id}
                onClick={() => setGalleryModalOpen(true)}
                className={`relative h-[172px] sm:h-[222px] rounded-3xl overflow-hidden cursor-pointer group shadow-sm ${
                  isSoldOut ? 'sold-out-card' : ''
                }`}
              >
                <img
                  src={photo.file_url}
                  alt="Property Detail"
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    isSoldOut ? 'sold-out-img' : ''
                  }`}
                />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                  {photo.media_type === 'site_plan' ? '📐 Cadastral Site Plan' : `Photo ${index + 2}`}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => setGalleryModalOpen(true)}
              className="col-span-2 lg:col-span-1 py-3 px-4 rounded-2xl bg-white border border-gray-200 hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Maximize2 className="w-4 h-4 text-blue-600" />
              <span>View All {photos.length} Photos & Cadastral Plan (PDF)</span>
            </button>
          </div>
        </div>

        {/* Quick Specs 4-Badge Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Dimensions
            </span>
            <p className="text-sm sm:text-base font-extrabold text-slate-900">
              {property.specs?.plot_dimensions || '70 x 100 ft'}
            </p>
            <span className="text-[11px] text-slate-500">0.16 Acre / 650 m²</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Property Type
            </span>
            <p className="text-sm sm:text-base font-extrabold text-slate-900 capitalize">
              {property.property_type === 'land' ? 'Serviced Plot' : property.property_type}
            </p>
            <span className="text-[11px] text-slate-500">Low-Density Residential</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Documentation
            </span>
            <p className="text-sm sm:text-base font-extrabold text-slate-900">
              Indenture Clear
            </p>
            <span className="text-[11px] text-slate-500">Lands Commission Search</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Coordinates
            </span>
            <p className="text-sm sm:text-base font-extrabold text-slate-900">
              4 Beacons Set
            </p>
            <span className="text-[11px] text-slate-500">WGS84 Ghana Datum</span>
          </div>
        </div>

        {/* 2-Column Split: Dossier (Left 8) + Sticky Inspection Card (Right 4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Surveyor's Dossier */}
          <div className="lg:col-span-8 space-y-8">
            {/* Surveyor Dossier Header Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-4">
                <div>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider">
                    Cadastral Intelligence
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-2">
                    Surveyor's Dossier & Field Inspection Report
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Physical ground verification and title provenance dossier conducted under GhIS professional standards.
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-gray-200 flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-xs border-2 border-emerald-400">
                    KM
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900">Ing. Kwame Mensah</p>
                    <p className="text-[10px] text-slate-500">Lic: GhIS/LS-482 • Regional Cadastre</p>
                    <span className="inline-block text-[9px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded mt-0.5">
                      Audit Signed & Sealed
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Report Sections */}
              <div className="mt-8 space-y-6">
                {/* 1. Topography, Soil & Hydrology Profile */}
                <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/80">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">1</span>
                    Topography, Soil & Hydrology Profile
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Gradient & Aspect</span>
                      <p className="font-bold text-slate-800">3% Southward Slope</p>
                      <p className="text-[11px] text-slate-500 mt-1">Excellent natural stormwater run-off. Zero pooling during monsoon spells.</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Subsoil Bearing Capacity</span>
                      <p className="font-bold text-slate-800">Red Laterite Compact</p>
                      <p className="text-[11px] text-slate-500 mt-1">High shear strength, standard strip foundation suitable; no expensive piling required.</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Flood Risk Assessment</span>
                      <p className="font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Zone Zero (High Elevation)
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">Located atop Anaji Ridge, 44m above coastal mean sea level.</p>
                    </div>
                  </div>
                </div>

                {/* 2. Infrastructure, Grid Access & Right-of-Way */}
                <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/80">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">2</span>
                    Infrastructure, Grid Access & Right-of-Way
                  </h3>
                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-gray-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-800">Road Width & Feeder Connection:</strong> Directly fronts a cleared 60-foot communal easement road. Directly connects to the Anaji - Apollo asphalt artery in 3 minutes (550m). Fully accessible to heavy haulage cement trucks and building material logistics.
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-gray-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-800">Grid Power (ECG):</strong> High-voltage step-down transformer positioned 80 meters west. Dedicated ECG concrete utility poles with existing 3-phase domestic service run immediately parallel to the plot boundary.
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-gray-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-800">Municipal Water (GWCL):</strong> Ghana Water Company Limited 6-inch main line runs alongside the access corridor. Neighboring occupied villas report uninterrupted pressurized supply.
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Proximity & Strategic Neighborhood Landmarks */}
                <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/80">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">3</span>
                    Proximity & Strategic Neighborhood Landmarks
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Retail & Daily Living</span>
                      <p className="font-extrabold text-slate-900">800 meters</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Anaji Choice Mart & Pharmacy Strip</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Educational Hub</span>
                      <p className="font-extrabold text-slate-900">2.1 km</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">St. Mary's Boys Senior High & Ridge Schools</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Commercial Gateway</span>
                      <p className="font-extrabold text-slate-900">12 mins</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Takoradi Deepwater Port & Harbour Business District</p>
                    </div>
                  </div>
                </div>

                {/* 4. Title Provenance & Registry Search Certification */}
                <div className="bg-emerald-50/60 rounded-2xl p-5 border border-emerald-200">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">4</span>
                    Title Provenance & Registry Search Certification
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Zero Competing Stool or Family Claims
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Official search conducted at the Lands Commission Sekondi-Takoradi Registry (Search Certificate No. ST-LC-2024-3841, dated Nov 14, 2024). Clean and unencumbered root of title rooted in the paramount stool allottee with uninterrupted documentary conveyance.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCertificateModalOpen(true)}
                      className="px-4 py-2 bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-300 shadow-sm flex-shrink-0 transition-colors"
                    >
                      View Search Certificate
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Verified Leaflet Cadastral Map */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <div className="mb-4">
                <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full uppercase tracking-wider">
                  Geodetic Registry
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2">
                  Verified Cadastral Coordinates & Location
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Live polygon boundary mapping with four certified beacon points.
                </p>
              </div>

              <DetailMap
                latitude={property.latitude}
                longitude={property.longitude}
                referenceCode={property.reference_code}
                title={property.title}
              />
            </div>
          </div>

          {/* Right Column: Sticky Inspection Card */}
          <div className="lg:col-span-4 sticky top-[92px] space-y-5">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-lg">
              {/* Acquisition Price */}
              <div className="pb-5 border-b border-gray-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Acquisition Price
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    Verified Valuation
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">
                    GHS {property.price.toLocaleString()}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    ≈ ${usdPrice.toLocaleString()} USD
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Direct stool/licensee conveyance — No intermediary markup
                </p>
              </div>

              {/* Physical Inspection Assurance Box */}
              <div className="mt-4 bg-emerald-50/80 rounded-2xl p-3.5 border border-emerald-200/80 flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="text-[11px] text-emerald-900">
                  <strong>PHYSICALLY INSPECTED & BEACON-CONFIRMED:</strong> Boundary pillars firmly cast & recorded with Impact Haven Field Division.
                </div>
              </div>

              {/* Inspection Form or Sold Out State */}
              {isSoldOut ? (
                <div className="mt-6 bg-slate-50 rounded-2xl p-5 border border-slate-200 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">
                    Property Sold Out — Inquiries Closed
                  </h4>
                  <p className="text-xs text-slate-500">
                    This property has been successfully acquired through Impact Haven Escrow and deeded to the new owner. Inquiries are permanently closed.
                  </p>
                  <Link
                    href="/explore"
                    className="inline-block mt-2 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Browse Active Inventory
                  </Link>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {inquirySuccess ? (
                    <motion.div
                      key="inquiry-success"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-6 bg-emerald-50 rounded-2xl p-5 border border-emerald-200 text-center space-y-3"
                    >
                      <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-sm">
                        <Check className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-emerald-950">
                        Site Inspection Request Received!
                      </h4>
                      <p className="text-xs text-emerald-800 leading-relaxed">
                        Our Sekondi-Takoradi cadastral liaison officer will contact you via WhatsApp shortly to coordinate your physical or virtual walkthrough.
                      </p>
                      <button
                        type="button"
                        onClick={() => setInquirySuccess(false)}
                        className="text-xs font-semibold text-emerald-700 underline hover:text-emerald-900 transition-colors"
                      >
                        Submit another request
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="inquiry-form"
                      onSubmit={handleInquirySubmit}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-6 space-y-4"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Schedule Physical Site Inspection
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Our licensed liaison accompanies you or your appointed representative directly to the physical beacons.
                        </p>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Full Name / Representative Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Kwame Mensah or Diaspora Rep"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full px-3.5 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          WhatsApp / Phone Number
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="px-2.5 py-2 text-xs font-semibold bg-slate-100 border border-gray-300 rounded-xl text-slate-600">
                            🇬🇭 +233
                          </span>
                          <input
                            type="tel"
                            required
                            placeholder="501234567"
                            value={whatsappPhone}
                            onChange={(e) => setWhatsappPhone(e.target.value)}
                            className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="kwame@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Preferred Inspection Date
                        </label>
                        <input
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full px-3.5 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50 text-slate-700"
                        />
                      </div>

                      {/* Inspection Format Radio */}
                      <div className="space-y-1.5 pt-1">
                        <label className="block text-[11px] font-semibold text-slate-700">
                          Inspection Format
                        </label>
                        <label
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs transition-colors ${
                            format === 'in_person'
                              ? 'border-blue-500 bg-blue-50/40'
                              : 'border-gray-200 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="inspection_format"
                            checked={format === 'in_person'}
                            onChange={() => setFormat('in_person')}
                            className="mt-0.5 text-blue-600"
                          />
                          <div>
                            <strong className="block font-semibold text-slate-800">
                              In-Person Ground Walk
                            </strong>
                            <span className="text-[10px] text-slate-500">
                              Liaison meets you or representative at plot junction
                            </span>
                          </div>
                        </label>

                        <label
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs transition-colors ${
                            format === 'live_video'
                              ? 'border-blue-500 bg-blue-50/40'
                              : 'border-gray-200 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="inspection_format"
                            checked={format === 'live_video'}
                            onChange={() => setFormat('live_video')}
                            className="mt-0.5 text-blue-600"
                          />
                          <div>
                            <strong className="block font-semibold text-slate-800">
                              Live Video Walk-Through with Surveyor
                            </strong>
                            <span className="text-[10px] text-slate-500">
                              High-definition WhatsApp broadcast directly from beacons
                            </span>
                          </div>
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={submittingInquiry}
                        className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
                      >
                        {submittingInquiry ? 'Booking Site Inspection...' : 'Request Physical Viewing →'}
                      </button>

                      <div className="pt-2 text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Diaspora Escrow Guarantee • Fully Licensed Conveyance</span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              )}
            </div>

            {/* Direct Liaison WhatsApp Desk */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                  IH
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Cadastral Field Desk</p>
                  <p className="text-[11px] text-slate-500">+233 (0) 302 789 400</p>
                </div>
              </div>
              <a
                href="https://wa.me/233302789400"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center gap-1.5 transition-colors"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full Photo & Site Plan Modal Viewer with AnimatePresence & Keyboard Nav */}
      <AnimatePresence>
        {galleryModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setGalleryModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 bg-slate-950 flex items-center justify-between text-white border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">{property.reference_code}</span>
                  <span className="text-sm font-bold text-slate-200">{property.title}</span>
                  <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                    ({activePhotoIndex + 1} / {photos.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Main Photo Stage with Chevrons and Image Crossfade */}
              <div className="relative flex-1 overflow-hidden p-4 flex items-center justify-center min-h-[380px] bg-slate-950/50">
                {/* Prev Button */}
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                  className="absolute left-4 sm:left-6 z-10 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center transition-all hover:scale-105 shadow-xl border border-slate-700"
                  title="Previous photo (Left arrow key)"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={photos[activePhotoIndex]?.id || activePhotoIndex}
                    src={photos[activePhotoIndex]?.file_url}
                    alt="Full View"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="max-h-[65vh] max-w-full object-contain rounded-xl select-none shadow-2xl"
                  />
                </AnimatePresence>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex((prev) => (prev + 1) % photos.length)}
                  className="absolute right-4 sm:right-6 z-10 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center transition-all hover:scale-105 shadow-xl border border-slate-700"
                  title="Next photo (Right arrow key)"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Thumbnails row */}
              <div className="p-4 bg-slate-950 flex items-center justify-center gap-2 overflow-x-auto border-t border-slate-800">
                {photos.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                      activePhotoIndex === idx ? 'border-blue-500 scale-105 shadow' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={p.file_url} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lands Commission Certificate Modal with AnimatePresence */}
      <AnimatePresence>
        {certificateModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setCertificateModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-slate-900 text-base">Lands Commission Official Search</h3>
                <button
                  type="button"
                  onClick={() => setCertificateModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border font-mono text-xs space-y-2 text-slate-700">
                <p><strong>REGISTRY:</strong> Sekondi-Takoradi Lands Commission</p>
                <p><strong>SEARCH CERT NO:</strong> ST-LC-2024-3841</p>
                <p><strong>PARCEL REF:</strong> {property.reference_code}</p>
                <p><strong>STATUS:</strong> Unencumbered Root of Title Verified</p>
                <p><strong>ALLOTTEE:</strong> Confirmed Paramount Stool Conveyance</p>
                <p><strong>CERTIFIED BY:</strong> Regional Registrar & Cadastral Directorate</p>
              </div>
              <button
                type="button"
                onClick={() => setCertificateModalOpen(false)}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors text-white font-bold text-xs"
              >
                Close Certificate
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
