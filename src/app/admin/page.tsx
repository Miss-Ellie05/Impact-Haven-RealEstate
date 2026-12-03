'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Building,
  CheckCircle2,
  Clock,
  Layers,
  FileText,
  MapPin,
  UploadCloud,
  X,
  ExternalLink,
  Phone,
  MessageCircle,
  Download,
  Plus,
  Trash2,
  Image as ImageIcon,
  Check,
  AlertCircle,
  Search,
  Filter,
  Users,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { store } from '@/lib/data/store';
import { PropertyWithDetails, PropertyStatus, Inquiry, Profile } from '@/types';

export default function AdminPortalPage() {
  const [activeMainTab, setActiveMainTab] = useState<'properties' | 'crm'>('properties');
  const [pipelineFilter, setPipelineFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [properties, setProperties] = useState<PropertyWithDetails[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit Drawer State
  const [selectedProperty, setSelectedProperty] = useState<PropertyWithDetails | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  // New Property Modal State
  const [newPropertyModalOpen, setNewPropertyModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCity, setNewCity] = useState('Takoradi');
  const [newNeighborhood, setNewNeighborhood] = useState('Anaji');
  const [newPrice, setNewPrice] = useState('420000');
  const [newType, setNewType] = useState('land');

  // Drawer Form State
  const [editStatus, setEditStatus] = useState<PropertyStatus>('available');
  const [isFeatured, setIsFeatured] = useState(false);
  const [editPrice, setEditPrice] = useState(0);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPlotDimensions, setEditPlotDimensions] = useState('');
  const [editPerimeter, setEditPerimeter] = useState('142.40 Meters');
  const [editPillars, setEditPillars] = useState('BP-1, BP-2, BP-3, BP-4');
  const [editLat, setEditLat] = useState(0);
  const [editLon, setEditLon] = useState(0);

  const loadData = async () => {
    setLoading(true);
    const [props, inqs, profs] = await Promise.all([
      store.getProperties({ showSoldOut: true }),
      store.getInquiries(),
      store.getProfiles(),
    ]);
    setProperties(props);
    setInquiries(inqs);
    setProfiles(profs);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openEditDrawer = (property: PropertyWithDetails) => {
    setSelectedProperty(property);
    setEditStatus(property.status);
    setIsFeatured(property.is_featured);
    setEditPrice(property.price);
    setEditTitle(property.title);
    setEditDescription(property.description);
    setEditPlotDimensions(property.specs?.plot_dimensions || '70 x 100 ft (0.16 Acre / 650 m²)');
    setEditLat(property.latitude);
    setEditLon(property.longitude);
    setDrawerOpen(true);
  };

  const handleSaveDrawerChanges = async () => {
    if (!selectedProperty) return;
    setIsSaving(true);

    await store.updateProperty(selectedProperty.id, {
      title: editTitle,
      description: editDescription,
      price: Number(editPrice),
      status: editStatus,
      is_featured: isFeatured,
      latitude: Number(editLat),
      longitude: Number(editLon),
      specs: {
        ...selectedProperty.specs,
        plot_dimensions: editPlotDimensions,
      } as any,
    });

    await loadData();
    setIsSaving(false);
    setSaveToast(true);
    setTimeout(() => {
      setSaveToast(false);
      setDrawerOpen(false);
    }, 1200);
  };

  const handleCreateNewProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    await store.createProperty({
      title: newTitle,
      description: 'Newly logged property parcel queued for cadastral survey.',
      property_type: newType as any,
      price: Number(newPrice),
      city: newCity,
      neighborhood: newNeighborhood,
    });
    await loadData();
    setNewPropertyModalOpen(false);
    setNewTitle('');
  };

  const handleUpdateInquiryStatus = async (id: string, status: any) => {
    await store.updateInquiryStatus(id, status);
    await loadData();
  };

  const handleExportRegistry = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Reference Code,Title,Type,City,Neighborhood,Price GHS,Status,Latitude,Longitude']
        .concat(
          properties.map(
            (p) =>
              `"${p.reference_code}","${p.title.replace(/"/g, '""')}","${p.property_type}","${
                p.city
              }","${p.neighborhood}",${p.price},"${p.status}",${p.latitude},${p.longitude}`
          )
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `impact-haven-cadastral-registry-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Pipeline Filter logic
  const filteredProperties = properties.filter((p) => {
    if (pipelineFilter !== 'all' && p.status !== pipelineFilter) return false;
    if (regionFilter !== 'all' && !p.city.toLowerCase().includes(regionFilter.toLowerCase()))
      return false;
    return true;
  });

  const countPending = properties.filter((p) => p.status === 'pending_survey').length;
  const countDraft = properties.filter((p) => p.status === 'surveyed_draft').length;
  const countAvailable = properties.filter((p) => p.status === 'available').length;
  const countUnderOffer = properties.filter((p) => p.status === 'under_offer').length;
  const countSoldOut = properties.filter((p) => p.status === 'sold_out').length;

  return (
    <div className="bg-slate-100 min-h-screen pb-20">
      {/* Top Cadastral Status Bar matching Image 6 */}
      <div className="bg-slate-950 text-slate-300 text-xs px-4 sm:px-6 lg:px-8 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 font-mono">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Surveyor & Operations Portal
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">Protected Route (Role: Admin / Surveyor)</span>
          <span className="text-slate-600">|</span>
          <span className="text-emerald-400 font-semibold">Ghana Cadastral & MLS Sync Active</span>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          <span>EPSG: 2136 (Ghana Grid)</span>
          <span>MLS Sync: OK</span>
          <div className="flex items-center gap-1.5 text-white font-bold">
            <div className="w-5 h-5 rounded-full bg-blue-600 text-[10px] flex items-center justify-center">
              KM
            </div>
            <span>K. Mensah</span>
            <span className="text-[10px] text-emerald-400 font-normal">(Licensed GhIS)</span>
          </div>
        </div>
      </div>

      {/* Main Subheader */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
              </div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Surveyor & Admin Control Portal
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
                CADASTRE CORE V4.2
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Live Cadastral Verification & Content Pipeline • Greater Accra, Ashanti (Kumasi), and Western (Takoradi) Operational Zones
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportRegistry}
              className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-2 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Export Registry (.CSV / GeoJSON)</span>
            </button>

            <button
              type="button"
              onClick={() => setNewPropertyModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>+ Log New Property</span>
            </button>
          </div>
        </div>

        {/* 2 Primary Tabs: Verification & Content vs Inquiries & CRM */}
        <div className="max-w-7xl mx-auto mt-6 flex items-center gap-2 border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveMainTab('properties')}
            className={`relative pb-3 px-3 text-xs font-bold transition-all flex items-center gap-2 ${
              activeMainTab === 'properties'
                ? 'text-blue-600'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Property Verification & Content Manager</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-blue-100 text-blue-800">
              {properties.length}
            </span>
            {activeMainTab === 'properties' && (
              <motion.div
                layoutId="admin-active-tab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveMainTab('crm')}
            className={`relative pb-3 px-3 text-xs font-bold transition-all flex items-center gap-2 ${
              activeMainTab === 'crm'
                ? 'text-blue-600'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Customer Inquiries & Registered Profiles</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-emerald-100 text-emerald-800">
              {inquiries.length} New
            </span>
            {activeMainTab === 'crm' && (
              <motion.div
                layoutId="admin-active-tab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </button>
        </div>
      </div>

      {/* Main Workspace Layout with Left Sidebar matching Image 6 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Cadastre Sidebar */}
          <div className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Cadastre & Survey Core
                </span>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMainTab('properties');
                      setPipelineFilter('all');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold bg-blue-50 text-blue-700 flex items-center justify-between"
                  >
                    <span>Overview Dashboard</span>
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMainTab('properties');
                      setPipelineFilter('pending_survey');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center justify-between"
                  >
                    <span>Boundary Verifications</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {countPending}
                    </span>
                  </button>
                  <Link
                    href="/explore"
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center justify-between block"
                  >
                    <span>Cadastral Map Sync</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveMainTab('crm')}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center justify-between"
                  >
                    <span>Site Inspection Reports</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMainTab('properties');
                      setPipelineFilter('under_offer');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center justify-between"
                  >
                    <span>Escrow & Titles</span>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Administration
                </span>
                <div className="space-y-1 text-xs text-slate-600 font-medium">
                  <div className="px-3 py-1.5 hover:bg-slate-50 rounded-xl cursor-pointer">
                    Licensed Surveyors
                  </div>
                  <div className="px-3 py-1.5 hover:bg-slate-50 rounded-xl cursor-pointer">
                    Audit & Cadastre Logs
                  </div>
                  <div className="px-3 py-1.5 hover:bg-slate-50 rounded-xl cursor-pointer">
                    Portal Settings
                  </div>
                </div>
              </div>

              {/* Lands Commission API Status */}
              <div className="bg-slate-900 text-white p-3 rounded-xl border border-slate-800 text-[11px] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Lands Commission API</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Online (Golden Triangle Cadastre Node)
                </p>
              </div>
            </div>
          </div>

          {/* Right Main Content Area (9 Cols) */}
          <div className="lg:col-span-9 space-y-6">
            {activeMainTab === 'properties' ? (
              <>
                {/* 1. Pipeline Metrics Grid matching Image 6 */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div
                    onClick={() => setPipelineFilter('all')}
                    className={`bg-white p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      pipelineFilter === 'all'
                        ? 'border-blue-600 ring-2 ring-blue-500/20 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      TOTAL PORTFOLIO
                    </span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{properties.length}</p>
                    <span className="text-[10px] font-semibold text-blue-600">100% GhIS</span>
                  </div>

                  <div
                    onClick={() => setPipelineFilter('pending_survey')}
                    className={`bg-white p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      pipelineFilter === 'pending_survey'
                        ? 'border-yellow-500 ring-2 ring-yellow-500/20 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-yellow-600 uppercase tracking-wider block">
                      PENDING SURVEY
                    </span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{countPending}</p>
                    <span className="text-[10px] font-semibold text-slate-500">Flagged site inspection</span>
                  </div>

                  <div
                    onClick={() => setPipelineFilter('surveyed_draft')}
                    className={`bg-white p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      pipelineFilter === 'surveyed_draft'
                        ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                      SURVEYED DRAFTS
                    </span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{countDraft}</p>
                    <span className="text-[10px] font-semibold text-slate-500">Ready for admin OK</span>
                  </div>

                  <div
                    onClick={() => setPipelineFilter('available')}
                    className={`bg-white p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      pipelineFilter === 'available'
                        ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">
                      AVAILABLE (LIVE)
                    </span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{countAvailable}</p>
                    <span className="text-[10px] font-semibold text-emerald-700">MLS Syndicated</span>
                  </div>

                  <div
                    onClick={() => setPipelineFilter('under_offer')}
                    className={`bg-white p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      pipelineFilter === 'under_offer'
                        ? 'border-purple-500 ring-2 ring-purple-500/20 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider block">
                      UNDER OFFER
                    </span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{countUnderOffer}</p>
                    <span className="text-[10px] font-semibold text-slate-500">Escrow pending</span>
                  </div>

                  <div
                    onClick={() => setPipelineFilter('sold_out')}
                    className={`bg-white p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      pipelineFilter === 'sold_out'
                        ? 'border-slate-700 ring-2 ring-slate-500/20 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      SOLD OUT
                    </span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{countSoldOut}</p>
                    <span className="text-[10px] font-semibold text-slate-400">Archived to Deeds</span>
                  </div>
                </div>

                {/* Filter Tabs + District Selector */}
                <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPipelineFilter('all')}
                      className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                        pipelineFilter === 'all'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      All ({properties.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPipelineFilter('pending_survey')}
                      className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                        pipelineFilter === 'pending_survey'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Pending Survey ({countPending})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPipelineFilter('available')}
                      className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                        pipelineFilter === 'available'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Available ({countAvailable})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPipelineFilter('sold_out')}
                      className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                        pipelineFilter === 'sold_out'
                          ? 'bg-slate-800 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Sold Out ({countSoldOut})
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-semibold">FILTER BY:</span>
                    <select
                      value={regionFilter}
                      onChange={(e) => setRegionFilter(e.target.value)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-xl border border-gray-300 bg-white focus:outline-none"
                    >
                      <option value="all">All Ghana Districts / Regions</option>
                      <option value="Takoradi">Western (Sekondi-Takoradi)</option>
                      <option value="Accra">Greater Accra</option>
                    </select>
                  </div>
                </div>

                {/* Property Registry Table */}
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-100 bg-slate-50/50 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Property & Reference Registry ({filteredProperties.length})
                    </span>
                    <span className="text-xs text-slate-400">Click any listing to open verification drawer</span>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {filteredProperties.map((prop) => {
                      const cover =
                        prop.media.find((m) => m.is_cover)?.file_url || prop.media[0]?.file_url;
                      const isSoldOut = prop.status === 'sold_out';

                      return (
                        <div
                          key={prop.id}
                          onClick={() => openEditDrawer(prop)}
                          className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-blue-50/40 transition-colors cursor-pointer ${
                            selectedProperty?.id === prop.id ? 'bg-blue-50/60' : ''
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200">
                              <img
                                src={cover}
                                alt={prop.title}
                                className={`w-full h-full object-cover ${isSoldOut ? 'grayscale' : ''}`}
                              />
                              {isSoldOut && (
                                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                                  <span className="text-[8px] font-bold text-white bg-slate-900 px-1 rounded">
                                    SOLD
                                  </span>
                                </div>
                              )}
                            </div>

                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold text-blue-600">
                                  {prop.reference_code}
                                </span>
                                <span className="text-[10px] text-slate-400">
                                  Title Reg: GA/894/23
                                </span>
                                {prop.is_featured && (
                                  <span className="text-[9px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded">
                                    Featured
                                  </span>
                                )}
                              </div>
                              <h4 className="text-sm font-bold text-slate-900">{prop.title}</h4>
                              <p className="text-xs text-slate-500">
                                {prop.neighborhood}, {prop.city} • Lat: {prop.latitude.toFixed(4)}, Lon:{' '}
                                {prop.longitude.toFixed(4)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-4">
                            <div className="text-left sm:text-right">
                              <p className="text-sm font-black text-slate-900">
                                GHS {prop.price.toLocaleString()}
                              </p>
                              <span className="text-[10px] text-slate-400">
                                ≈ ${(prop.price / 12).toFixed(0)} USD
                              </span>
                            </div>

                            <div>
                              {prop.status === 'available' ? (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  Available
                                </span>
                              ) : prop.status === 'sold_out' ? (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-white">
                                  Sold Out
                                </span>
                              ) : prop.status === 'under_offer' ? (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-300">
                                  Under Offer
                                </span>
                              ) : (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800 border border-yellow-300">
                                  Pending Survey
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openEditDrawer(prop);
                              }}
                              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-100 hover:bg-blue-600 hover:text-white transition-colors"
                            >
                              Edit / Verify
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              /* Tab 2: Customer Inquiries & Registered Profiles */
              <div className="space-y-6">
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-black text-slate-900">
                        Customer Viewing Inquiries CRM
                      </h3>
                      <p className="text-xs text-slate-500">
                        Direct liaison with prospective buyers, diaspora investors, and scheduling site visits.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      {inquiries.length} Active Requests
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-y border-gray-200">
                        <tr>
                          <th className="py-3 px-3">Property REF</th>
                          <th className="py-3 px-3">Customer Name</th>
                          <th className="py-3 px-3">WhatsApp / Phone</th>
                          <th className="py-3 px-3">Date & Format</th>
                          <th className="py-3 px-3">Inquiry Status</th>
                          <th className="py-3 px-3">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {inquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-slate-50">
                            <td className="py-3 px-3 font-mono font-bold text-blue-600">
                              <Link
                                href={`/properties/${inq.property_ref || 'IH-TK-0418'}`}
                                className="hover:underline flex items-center gap-1"
                              >
                                {inq.property_ref || 'IH-TK-0418'}
                                <ExternalLink className="w-3 h-3 text-slate-400" />
                              </Link>
                            </td>
                            <td className="py-3 px-3">
                              <strong className="block text-slate-900">{inq.customer_name}</strong>
                              <span className="text-[10px] text-slate-400">{inq.customer_email}</span>
                            </td>
                            <td className="py-3 px-3">
                              <a
                                href={`https://wa.me/${inq.customer_phone.replace(/\+/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold"
                              >
                                <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                                <span>{inq.customer_phone}</span>
                              </a>
                            </td>
                            <td className="py-3 px-3">
                              <span className="font-semibold text-slate-800">
                                {inq.preferred_date || 'Flexible'}
                              </span>
                              <span className="block text-[10px] text-slate-400 capitalize">
                                {inq.inspection_format === 'live_video' ? '📹 Live Video' : '🚶 In-Person Ground'}
                              </span>
                            </td>
                            <td className="py-3 px-3">
                              <select
                                value={inq.status}
                                onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                                className="text-xs font-bold px-2 py-1 rounded-lg border border-gray-300 bg-white focus:outline-none"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="viewing_scheduled">Viewing Scheduled</option>
                                <option value="closed">Closed</option>
                              </select>
                            </td>
                            <td className="py-3 px-3">
                              <a
                                href={`https://wa.me/${inq.customer_phone.replace(/\+/g, '')}?text=Hello%20${encodeURIComponent(
                                  inq.customer_name
                                )},%20this%20is%20Impact%20Haven%20Cadastral%20Liaison%20regarding%20property%20${
                                  inq.property_ref
                                }`}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                              >
                                Chat
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Registered Profiles Table */}
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-slate-900">
                      Registered Users & Stakeholder Profiles
                    </h3>
                    <p className="text-xs text-slate-500">
                      Ghana Lands Commission verified staff, property owners, and registered buyers.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {profiles.map((prof) => (
                      <div
                        key={prof.id}
                        className="p-4 rounded-2xl border border-gray-200 bg-slate-50/50 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              prof.role === 'admin'
                                ? 'bg-purple-100 text-purple-800'
                                : prof.role === 'owner'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {prof.role}
                          </span>
                          <span className="text-[10px] text-slate-400">ID: {prof.id.slice(0, 8)}...</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-900">{prof.full_name}</h4>
                        <p className="text-xs text-slate-500">{prof.email}</p>
                        <p className="text-xs text-slate-500">{prof.phone_whatsapp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-Over Edit & Verification Drawer matching Image 6 */}
      <AnimatePresence>
        {drawerOpen && selectedProperty && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Backdrop Fade */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            {/* Slide-in Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl bg-white shadow-2xl h-full flex flex-col overflow-y-auto z-10"
            >
            {/* Drawer Header */}
            <div className="p-6 bg-slate-50 border-b border-gray-200 flex items-start justify-between sticky top-0 z-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <h3 className="text-lg font-black text-slate-900">
                    Edit & Verify Property • {selectedProperty.reference_code}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {selectedProperty.neighborhood}, {selectedProperty.city} • Last inspected by Kwame Mensah (L.S. #0418)
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-white hover:bg-slate-200 border border-gray-200 text-slate-700 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Body Form */}
            <div className="p-6 space-y-6 flex-1">
              {/* Verification Pipeline Status */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Verification Pipeline Status
                </label>
                <div className="grid grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditStatus('pending_survey')}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all text-center ${
                      editStatus === 'pending_survey'
                        ? 'bg-yellow-500 text-white border-yellow-500 shadow-sm'
                        : 'border-gray-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Pending Survey
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditStatus('surveyed_draft')}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all text-center ${
                      editStatus === 'surveyed_draft'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'border-gray-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Surveyed Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditStatus('available')}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all text-center ${
                      editStatus === 'available'
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                        : 'border-gray-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    ✓ Available
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditStatus('under_offer')}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all text-center ${
                      editStatus === 'under_offer'
                        ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                        : 'border-gray-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Under Offer
                  </button>
                </div>
              </div>

              {/* Toggles Row: Mark as Sold Out & Featured on Homepage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* One-Click Mark as Sold Out */}
                <div
                  onClick={() => setEditStatus(editStatus === 'sold_out' ? 'available' : 'sold_out')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    editStatus === 'sold_out'
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      Mark as Sold Out
                    </span>
                    <input
                      type="checkbox"
                      checked={editStatus === 'sold_out'}
                      onChange={() => {}}
                      className="rounded text-slate-900 w-4 h-4 cursor-pointer"
                    />
                  </div>
                  <p className={`text-[11px] leading-relaxed ${editStatus === 'sold_out' ? 'text-slate-300' : 'text-slate-500'}`}>
                    Instantly switches public listing to black-and-white Sold Out mode with grayscale watermark overlay & disables inquiries.
                  </p>
                </div>

                {/* Featured on Homepage */}
                <div
                  onClick={() => setIsFeatured(!isFeatured)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isFeatured
                      ? 'bg-blue-50 text-blue-900 border-blue-400 shadow-sm'
                      : 'bg-slate-50 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold flex items-center gap-1.5">
                      ⭐ Featured on Homepage
                    </span>
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={() => {}}
                      className="rounded text-blue-600 w-4 h-4 cursor-pointer"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Positions this verified property into the top recommended hero grid for international and Accra buyers.
                  </p>
                </div>
              </div>

              {/* Pricing & FX Benchmark */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Pricing (Ghana Cedis & FX Benchmark)
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-500">
                      GHC
                    </span>
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(Number(e.target.value))}
                      className="w-full pl-12 pr-4 py-2.5 text-xs font-black rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>
                  <div className="px-4 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold whitespace-nowrap">
                    ≈ ${(editPrice / 12).toLocaleString()} USD (FX: 12.0)
                  </div>
                </div>
              </div>

              {/* Listing Headline */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Listing Headline (Ghana MLS Standard)
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs font-bold rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Surveyed Description & Cadastral Remarks */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Surveyed Description & Cadastral Remarks
                </label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 font-normal leading-relaxed"
                />
              </div>

              {/* Cadastral Survey Specifications */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    📐 Cadastral Survey Specifications
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    Ghana Grid 2136
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Lot Area Size</span>
                    <input
                      type="text"
                      value={editPlotDimensions}
                      onChange={(e) => setEditPlotDimensions(e.target.value)}
                      className="w-full px-2 py-1.5 text-xs font-bold rounded-lg border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Boundary Perimeter</span>
                    <input
                      type="text"
                      value={editPerimeter}
                      onChange={(e) => setEditPerimeter(e.target.value)}
                      className="w-full px-2 py-1.5 text-xs font-bold rounded-lg border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Pillar Markers</span>
                    <input
                      type="text"
                      value={editPillars}
                      onChange={(e) => setEditPillars(e.target.value)}
                      className="w-full px-2 py-1.5 text-xs font-bold rounded-lg border border-gray-300 bg-white"
                    />
                  </div>
                </div>

                {/* GPS Coordinates Match Box */}
                <div className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-mono text-[11px] font-bold text-slate-800">
                      Lat: {Number(editLat).toFixed(6)} • Lon: {Number(editLon).toFixed(6)}
                    </p>
                    <span className="text-[10px] text-emerald-600 font-semibold">
                      GPS Cadastral Match: 99.8% precision with Lands Comm database
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditLat(5.65124);
                      setEditLon(-0.14721);
                    }}
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-700"
                  >
                    Recalibrate
                  </button>
                </div>
              </div>

              {/* Site Plans & Boundary Photo Storage */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Site Plans & Boundary Photo Storage
                  </span>
                  <span className="text-[10px] font-mono text-emerald-600 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Supabase Bucket: property-media
                  </span>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-4 text-center bg-slate-50/50 hover:border-blue-500 transition-colors cursor-pointer">
                  <UploadCloud className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                  <p className="text-xs font-bold text-slate-800">
                    Drag & drop boundary photos or site plans
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    High-res TIFF, GeoTIFF, RAW, JPG or signed Lands Commission PDFs up to 50MB
                  </p>
                </div>

                {/* Photo Thumbnails */}
                <div className="grid grid-cols-4 gap-2 pt-2">
                  {selectedProperty.media.map((m, idx) => (
                    <div
                      key={m.id}
                      className="relative h-20 rounded-xl overflow-hidden border border-gray-200 group"
                    >
                      <img src={m.file_url} alt="media" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                        <button
                          type="button"
                          className="p-1 bg-white rounded text-slate-800 hover:text-blue-600"
                          title="Set as Cover"
                        >
                          ⭐
                        </button>
                        <button
                          type="button"
                          className="p-1 bg-red-600 rounded text-white hover:bg-red-700"
                          title="Delete photo"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="absolute bottom-1 left-1 px-1.5 py-0.2 rounded text-[8px] font-bold bg-slate-900/80 text-white uppercase">
                        {idx === 0 ? 'COVER PHOTO' : idx === 1 ? 'PILLAR BP-1' : idx === 2 ? 'DRONE AERIAL' : 'SITE PLAN'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Drawer Action Footer */}
            <div className="p-4 bg-slate-50 border-t border-gray-200 flex items-center justify-between sticky bottom-0 z-10">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveDrawerChanges}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={handleSaveDrawerChanges}
                  disabled={isSaving}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-600/30 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isSaving ? (
                    'Publishing...'
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Save & Publish Changes</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

      {/* Save Toast Feedback */}
      <AnimatePresence>
        {saveToast && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-bold"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Cadastral updates saved and synced to public registry!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Log New Property Modal */}
      <AnimatePresence>
        {newPropertyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setNewPropertyModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <Plus className="w-5 h-5 text-blue-600" />
                  Log New Cadastral Parcel
                </h3>
                <button
                  type="button"
                  onClick={() => setNewPropertyModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateNewProperty} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Listing Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Serviced Residential Plot — Beach Road"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">City / Region</label>
                    <select
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300"
                    >
                      <option value="Takoradi">Takoradi (Western)</option>
                      <option value="Accra">Accra (Greater Accra)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Neighborhood</label>
                    <input
                      type="text"
                      required
                      placeholder="Anaji"
                      value={newNeighborhood}
                      onChange={(e) => setNewNeighborhood(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Property Type</label>
                    <select
                      value={newType}
                      onChange={(e) => setNewType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300"
                    >
                      <option value="land">Land</option>
                      <option value="house">House / Villa</option>
                      <option value="apartment">Apartment</option>
                      <option value="commercial">Commercial</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Price (GHS)</label>
                    <input
                      type="number"
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors mt-2"
                >
                  Log Property to Pipeline
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
