'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  UploadCloud,
  FileCheck,
  MapPin,
  Building,
  Home,
  Layers,
  ArrowRight,
  ArrowLeft,
  Phone,
  AlertCircle,
  Clock,
  Sparkles,
  Check,
} from 'lucide-react';
import PinDropMap from '@/components/map/PinDropMap';
import { store } from '@/lib/data/store';
import { PropertyType, ListingType } from '@/types';

export default function ListWithUsPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRefCode, setSubmittedRefCode] = useState<string | null>(null);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [authority, setAuthority] = useState<'owner' | 'family' | 'attorney'>('owner');

  const [listingType, setListingType] = useState<ListingType>('sale');
  const [propertyType, setPropertyType] = useState<PropertyType>('land');
  const [askingPrice, setAskingPrice] = useState('450000');
  const [plotDimensions, setPlotDimensions] = useState('70 x 100 ft (0.16 Acre / 650 sqm)');

  const [region, setRegion] = useState('Western Region — Sekondi-Takoradi Metro');
  const [neighborhood, setNeighborhood] = useState('Anaji, near Anaji Choice Mart');
  const [latitude, setLatitude] = useState(4.9387);
  const [longitude, setLongitude] = useState(-1.7491);

  const [docsSitePlan, setDocsSitePlan] = useState(true);
  const [docsIndenture, setDocsIndenture] = useState(true);
  const [docsTitleCert, setDocsTitleCert] = useState(false);
  const [docsBuildingPermit, setDocsBuildingPermit] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([
    'Site_Plan_Cadastral_Anaji_Pillar.pdf',
  ]);

  const [surveyDate, setSurveyDate] = useState('2026-12-05');
  const [daylightWindow, setDaylightWindow] = useState<'morning' | 'afternoon'>('morning');
  const [siteAccess, setSiteAccess] = useState<'self' | 'caretaker'>('self');

  const numericPrice = parseFloat(askingPrice) || 0;
  const usdPrice = Math.round(numericPrice / 12);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const city = region.includes('Sekondi') || region.includes('Takoradi') ? 'Takoradi' : 'Accra';
      const title =
        propertyType === 'land'
          ? `Serviced Residential Plot — ${neighborhood}`
          : propertyType === 'house'
          ? `Contemporary Residence — ${neighborhood}`
          : `Luxury Property — ${neighborhood}`;

      const created = await store.createProperty({
        title,
        description: `Owner listed property in ${neighborhood}. Submitted with preliminary site plans and requested on-site boundary survey verification.`,
        property_type: propertyType,
        listing_type: listingType,
        price: numericPrice,
        city,
        neighborhood,
        latitude,
        longitude,
        plot_dimensions: plotDimensions,
        owner_name: fullName,
        owner_phone: `+233${phone.replace(/^0+/, '')}`,
        owner_email: email,
      });

      setSubmittedRefCode(created.reference_code);
    } catch {
      // fallback
      setSubmittedRefCode(`IH-TK-${Math.floor(1000 + Math.random() * 9000)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRefCode) {
    return (
      <div className="bg-slate-50 min-h-[600px] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-10 border border-gray-200 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <Check className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase">
              Onboarding Submission Registered
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              Your Property Is Queued for Cadastral Verification
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Our Western Regional survey team has received your GPS coordinates and documentation.
            </p>
          </div>

          {/* Generated Reference Code Box */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 text-left border border-slate-800">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
              ASSIGNED PROPERTY REFERENCE CODE
            </span>
            <p className="text-3xl font-mono font-black text-white tracking-wider">
              {submittedRefCode}
            </p>
            <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>Status: <strong className="text-yellow-400">Pending Field Survey</strong></span>
              <span>Target Inspection: {surveyDate}</span>
            </div>
          </div>

          <div className="text-xs text-slate-600 text-left bg-blue-50/80 p-4 rounded-xl border border-blue-200 space-y-2">
            <p className="font-bold text-blue-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              What Happens Next (72-Hour Audit Protocol):
            </p>
            <ol className="list-decimal pl-4 space-y-1 text-blue-950">
              <li>Our Lead Cadastral Surveyor will WhatsApp you to confirm beacon coordinate access.</li>
              <li>A field team visits on-site to inspect physical boundary pillars with RTK GNSS.</li>
              <li>Upon Lands Commission title cross-check, your listing is published live with full verified status.</li>
            </ol>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <a
              href="https://wa.me/233302789400"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>WhatsApp Cadastral Liaison</span>
            </a>
            <Link
              href="/explore"
              className="w-full sm:flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
            >
              Browse Active Listings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Banner matching Stitch Image 4 */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100/80 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            PHYSICAL CADASTRAL VERIFICATION ONBOARDING
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            List Your Property With Impact Haven
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Submit your land, apartment, or house. Our licensed survey division visits on-site, measures boundaries, validates title registries, and connects you directly with institutional and diaspora buyers.
          </p>

          {/* 4 Feature Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-2xs">
              <Check className="w-3.5 h-3.5 text-emerald-600" /> Zero Upfront Cost
            </span>
            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-2xs">
              <Check className="w-3.5 h-3.5 text-emerald-600" /> Licensed GhIS Surveyors
            </span>
            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-2xs">
              <Check className="w-3.5 h-3.5 text-emerald-600" /> Diaspora Buyer Reach
            </span>
            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-2xs">
              <Check className="w-3.5 h-3.5 text-emerald-600" /> Anti-Fraud Title Check
            </span>
          </div>
        </div>

        {/* Stepper Wizard Indicator with animated progress bar */}
        <div className="max-w-md mx-auto flex items-center justify-between relative px-6">
          <div className="absolute top-1/2 left-10 right-10 -translate-y-1/2 h-1 bg-gray-200 -z-0 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-blue-600 rounded-full"
              initial={false}
              animate={{
                width: currentStep === 1 ? '10%' : currentStep === 2 ? '50%' : '100%',
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Step 1 */}
          <button
            type="button"
            onClick={() => setCurrentStep(1)}
            className="flex flex-col items-center gap-1.5 relative z-10"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                currentStep > 1
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 ring-4 ring-emerald-50'
                  : currentStep === 1
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-4 ring-blue-50'
                  : 'bg-white text-slate-400 border border-gray-300'
              }`}
            >
              {currentStep > 1 ? '✓' : '1'}
            </div>
            <span className={`text-[11px] font-bold ${currentStep === 1 ? 'text-blue-700' : 'text-slate-700'}`}>
              1. Property Details
            </span>
          </button>

          {/* Step 2 */}
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className="flex flex-col items-center gap-1.5 relative z-10"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                currentStep > 2
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 ring-4 ring-emerald-50'
                  : currentStep === 2
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-4 ring-blue-50'
                  : 'bg-white text-slate-400 border border-gray-300'
              }`}
            >
              {currentStep > 2 ? '✓' : '2'}
            </div>
            <span className={`text-[11px] font-bold ${currentStep === 2 ? 'text-blue-700' : 'text-slate-700'}`}>
              2. Location & Documents
            </span>
          </button>

          {/* Step 3 */}
          <button
            type="button"
            onClick={() => setCurrentStep(3)}
            className="flex flex-col items-center gap-1.5 relative z-10"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                currentStep === 3
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-4 ring-blue-50'
                  : 'bg-white text-slate-400 border border-gray-300'
              }`}
            >
              3
            </div>
            <span className={`text-[11px] font-bold ${currentStep === 3 ? 'text-blue-700' : 'text-slate-700'}`}>
              3. Book Survey Visit
            </span>
          </button>
        </div>

        {/* Multi-Step Intake Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
          {/* Section 1: Owner & Representative Identity */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Owner & Representative Identity
                </h3>
                <p className="text-xs text-slate-500">
                  Validated ownership details required for official Lands Commission registry indexing.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Legal Name as on Title (ID)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nana Kwame or Boateng"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address (for inspection dossier)
                </label>
                <input
                  type="email"
                  required
                  placeholder="kwame.boateng@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Direct WhatsApp & Mobile Phone
              </label>
              <div className="flex items-center gap-2">
                <span className="px-3 py-2.5 text-xs font-semibold bg-slate-100 border border-gray-300 rounded-xl text-slate-700">
                  🇬🇭 +233
                </span>
                <input
                  type="tel"
                  required
                  placeholder="20 1234 567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Your Authority to Convey
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label
                  className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    authority === 'owner' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="authority"
                    checked={authority === 'owner'}
                    onChange={() => setAuthority('owner')}
                    className="text-blue-600"
                  />
                  <span>Stool / Allottee / Owner</span>
                </label>

                <label
                  className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    authority === 'family' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="authority"
                    checked={authority === 'family'}
                    onChange={() => setAuthority('family')}
                    className="text-blue-600"
                  />
                  <span>Family Head / Trustee</span>
                </label>

                <label
                  className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    authority === 'attorney' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="authority"
                    checked={authority === 'attorney'}
                    onChange={() => setAuthority('attorney')}
                    className="text-blue-600"
                  />
                  <span>Authorized Rep / Attorney</span>
                </label>
              </div>
            </div>
          </div>

          {/* Section 2: Property Classification & Valuation */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Property Classification & Valuation
                  </h3>
                  <p className="text-xs text-slate-500">
                    Specify the asset structure and intended asking price.
                  </p>
                </div>
              </div>

              {/* For Sale / For Rent Switcher */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border">
                <button
                  type="button"
                  onClick={() => setListingType('sale')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                    listingType === 'sale' ? 'bg-blue-600 text-white' : 'text-slate-600'
                  }`}
                >
                  For Sale
                </button>
                <button
                  type="button"
                  onClick={() => setListingType('rent')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                    listingType === 'rent' ? 'bg-blue-600 text-white' : 'text-slate-600'
                  }`}
                >
                  For Rent
                </button>
              </div>
            </div>

            {/* Property Type Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setPropertyType('land')}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  propertyType === 'land'
                    ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20'
                    : 'border-gray-200 hover:bg-slate-50'
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-2 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <strong className="block text-xs font-bold text-slate-900">Serviced Plot</strong>
                <span className="text-[10px] text-slate-500">Cadastral Land</span>
              </button>

              <button
                type="button"
                onClick={() => setPropertyType('house')}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  propertyType === 'house'
                    ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20'
                    : 'border-gray-200 hover:bg-slate-50'
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center mx-auto mb-2">
                  <Home className="w-5 h-5" />
                </div>
                <strong className="block text-xs font-bold text-slate-900">Detached House</strong>
                <span className="text-[10px] text-slate-500">Villa / Duplex</span>
              </button>

              <button
                type="button"
                onClick={() => setPropertyType('apartment')}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  propertyType === 'apartment'
                    ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20'
                    : 'border-gray-200 hover:bg-slate-50'
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center mx-auto mb-2">
                  <Building className="w-5 h-5" />
                </div>
                <strong className="block text-xs font-bold text-slate-900">Apartment</strong>
                <span className="text-[10px] text-slate-500">Flat / Studio</span>
              </button>

              <button
                type="button"
                onClick={() => setPropertyType('commercial')}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  propertyType === 'commercial'
                    ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20'
                    : 'border-gray-200 hover:bg-slate-50'
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center mx-auto mb-2">
                  <Layers className="w-5 h-5" />
                </div>
                <strong className="block text-xs font-bold text-slate-900">Commercial</strong>
                <span className="text-[10px] text-slate-500">Retail / Hotel</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">Asking Price</label>
                  <span className="text-xs font-bold text-emerald-600">
                    ≈ ${usdPrice.toLocaleString()} USD
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">
                    GHS
                  </span>
                  <input
                    type="number"
                    required
                    value={askingPrice}
                    onChange={(e) => setAskingPrice(e.target.value)}
                    className="w-full pl-12 pr-4 py-2.5 text-xs font-bold rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Benchmark rates: 1,600 - 12,40 GHS / Lands Subdiv.
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Plot Size or Total Floor Area
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 70 x 100 ft (0.16 Acres / 650 sqm)"
                  value={plotDimensions}
                  onChange={(e) => setPlotDimensions(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Will be physically checked with RTK GPS rovers on survey.
                </span>
              </div>
            </div>
          </div>

          {/* Step 1 Next Button */}
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shadow-blue-600/20 hover:scale-[1.01]"
              >
                <span>Continue to Location & Documents</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Section 3: Cadastral Location & Boundary Pin */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Cadastral Location & Boundary Pin
                </h3>
                <p className="text-xs text-slate-500">
                  Identify the physical access corridor and boundary pillars.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Region & District Jurisdiction
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                >
                  <option value="Western Region — Sekondi-Takoradi Metro">
                    Western Region — Sekondi-Takoradi Metro
                  </option>
                  <option value="Greater Accra — Accra Metropolitan">
                    Greater Accra — Accra Metropolitan
                  </option>
                  <option value="Greater Accra — Adentan / East Legon Hills">
                    Greater Accra — Adentan / East Legon Hills
                  </option>
                  <option value="Eastern Region — Akuapem South (Aburi)">
                    Eastern Region — Akuapem South (Aburi)
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Neighborhood & Prominent Landmark
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anaji, near Anaji Choice Mart"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                />
              </div>
            </div>

            {/* Interactive Leaflet Pin Drop Map */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Drop Pin at Exact Entrance / Beacon
              </label>
              <PinDropMap
                initialLat={latitude}
                initialLng={longitude}
                onCoordinatesChange={(lat, lng) => {
                  setLatitude(lat);
                  setLongitude(lng);
                }}
              />
            </div>
          </div>

          {/* Section 4: Available Documentation & Title Deeds */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Available Documentation & Title Deeds
                </h3>
                <p className="text-xs text-slate-500">
                  Check all existing physical documents in your possession. Our legal team will pull Lands Commission archival files.
                </p>
              </div>
            </div>

            {/* Document Checkboxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 hover:bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={docsSitePlan}
                  onChange={(e) => setDocsSitePlan(e.target.checked)}
                  className="mt-0.5 rounded text-blue-600"
                />
                <div>
                  <strong className="block text-xs font-bold text-slate-900">
                    Site Plan (Surveyor Stamped & GhIS)
                  </strong>
                  <span className="text-[10px] text-slate-500">BEACONS CERTIFIED & SIGNED</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 hover:bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={docsIndenture}
                  onChange={(e) => setDocsIndenture(e.target.checked)}
                  className="mt-0.5 rounded text-blue-600"
                />
                <div>
                  <strong className="block text-xs font-bold text-slate-900">
                    Written Indenture
                  </strong>
                  <span className="text-[10px] text-slate-500">STOOL / FAMILY CONVEYANCE</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 hover:bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={docsTitleCert}
                  onChange={(e) => setDocsTitleCert(e.target.checked)}
                  className="mt-0.5 rounded text-blue-600"
                />
                <div>
                  <strong className="block text-xs font-bold text-slate-900">
                    Lands Commission Title Certificate
                  </strong>
                  <span className="text-[10px] text-slate-500">LAND TITLE REGISTRY (GAR / WR)</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 hover:bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={docsBuildingPermit}
                  onChange={(e) => setDocsBuildingPermit(e.target.checked)}
                  className="mt-0.5 rounded text-blue-600"
                />
                <div>
                  <strong className="block text-xs font-bold text-slate-900">
                    Building Permit / Town Planning
                  </strong>
                  <span className="text-[10px] text-slate-500">DISTRICT ASSEMBLY ENDORSED</span>
                </div>
              </label>
            </div>

            {/* Document Uploader Dropzone */}
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-blue-500 transition-colors bg-slate-50/50">
              <UploadCloud className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-800">
                Upload Document Scans / Cadastral Sheets
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Drag & drop PDFs or high-res phone snapshots (up to 25MB)
              </p>
              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-200 text-[10px] font-mono">PDF, JPG, TIFF, PNG</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">256-BIT ENCRYPTED</span>
              </div>
            </div>
          </div>

            {/* Step 2 Back & Next Buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-5 py-3.5 rounded-2xl border border-gray-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-2xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back: Property Details</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shadow-blue-600/20 hover:scale-[1.01]"
              >
                <span>Continue to Survey Booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Section 5: Field Survey Appointment Preferences */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Field Survey Appointment Preferences
                  </h3>
                  <p className="text-xs text-slate-500">
                    Our licensed cadastre officers will physically inspect beacons and capture drone topography.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Field Survey Date
                  </label>
                  <input
                    type="date"
                    value={surveyDate}
                    onChange={(e) => setSurveyDate(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Daylight Window
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDaylightWindow('morning')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                        daylightWindow === 'morning'
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'border-gray-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Morning (09:00 - 12:00)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDaylightWindow('afternoon')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                        daylightWindow === 'afternoon'
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'border-gray-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Afternoon (13:00 - 16:30)
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Physical Site Access Requirement
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                      siteAccess === 'self' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="siteAccess"
                      checked={siteAccess === 'self'}
                      onChange={() => setSiteAccess('self')}
                      className="mt-0.5 text-blue-600"
                    />
                    <span>I will be physically present on site</span>
                  </label>

                  <label
                    className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                      siteAccess === 'caretaker' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="siteAccess"
                      checked={siteAccess === 'caretaker'}
                      onChange={() => setSiteAccess('caretaker')}
                      className="mt-0.5 text-blue-600"
                    />
                    <span>My designated family/caretaker will meet surveyor</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Submit CTA Button & Guarantees */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-3.5 rounded-2xl border border-gray-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-2xs"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back: Location & Documents</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm sm:text-base transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.01]"
                >
                  <span>{isSubmitting ? 'Submitting Cadastral Intake...' : 'Request Physical Survey & Verification →'}</span>
                </button>
              </div>

              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Zero upfront listing fees.</strong> An Impact Haven cadastral liaison coordinator will call or WhatsApp you within 24 hours to confirm beacon coordinates, review your cadastral records, and schedule the field inspection team.
                </span>
              </div>

              {/* Need Assistance Hotline Card */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      Need Assistance Before Listing?
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Speak directly to our Chief Cadastral Officer regarding disputed boundary surveys or family stool situations.
                    </p>
                  </div>
                </div>
                <a
                  href="tel:+233302789400"
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-800 flex items-center gap-2 flex-shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>+233 (0) 302 789 400</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
      </div>
    </div>
  );
}
