'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShieldCheck, ChevronDown, User, Shield, Compass, LogOut, CheckCircle2 } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    role: 'admin' | 'surveyor' | 'owner' | 'customer';
    badge: string;
  } | null>(null);

  useEffect(() => {
    // Check if user session exists in local storage or default to demo surveyor
    const savedUser = localStorage.getItem('impact_haven_current_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch {
        // default
      }
    } else {
      // Default to demo Ing. Kwame Mensah for seamless immediate testing of admin & public features
      const defaultUser = {
        name: 'Ing. Kwame Mensah',
        role: 'admin' as const,
        badge: 'Licensed Cadastral Surveyor & Admin',
      };
      setCurrentUser(defaultUser);
      localStorage.setItem('impact_haven_current_user', JSON.stringify(defaultUser));
    }
  }, []);

  const handleRoleSwitch = (role: 'admin' | 'owner' | 'customer') => {
    let updated;
    if (role === 'admin') {
      updated = {
        name: 'Ing. Kwame Mensah',
        role: 'admin' as const,
        badge: 'Licensed Cadastral Surveyor & Admin',
      };
    } else if (role === 'owner') {
      updated = {
        name: 'Nana Yaw Boateng',
        role: 'owner' as const,
        badge: 'Registered Property Owner',
      };
    } else {
      updated = {
        name: 'Dr. Akosua Serwaa',
        role: 'customer' as const,
        badge: 'Verified Buyer / Investor',
      };
    }
    setCurrentUser(updated);
    localStorage.setItem('impact_haven_current_user', JSON.stringify(updated));
    setUserDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 h-[72px] bg-white border-b border-gray-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)] backdrop-blur-md bg-white/95">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Brand + Nav Links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-blue-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 text-emerald-300" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                Impact Haven
              </span>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold -mt-0.5">
                Surveyed • Verified • Yours
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link
              href="/explore?type=sale"
              className={`relative py-1.5 transition-colors hover:text-blue-600 ${
                pathname === '/explore' ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              <span>Buy</span>
              {pathname === '/explore' && (
                <motion.div
                  layoutId="navbar-active-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-blue-600 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
            <Link
              href="/explore?type=rent"
              className="relative py-1.5 transition-colors hover:text-blue-600"
            >
              <span>Rent</span>
            </Link>
            <Link
              href="/explore?showSold=true"
              className="relative py-1.5 transition-colors hover:text-blue-600 flex items-center gap-1.5"
            >
              <span>Sold Archive</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-600 rounded">Deeds</span>
            </Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/#how-it-works"
            className="hidden lg:inline-flex text-sm font-medium text-slate-600 hover:text-blue-600 px-3 py-2 transition-colors"
          >
            How It Works
          </Link>

          <motion.div whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
            <Link
              href="/list-with-us"
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
            >
              List With Us
            </Link>
          </motion.div>

          {/* User Profile / Sign In Dropdown */}
          <div className="relative">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-gray-200 hover:border-blue-400 hover:bg-slate-50 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold border-2 border-emerald-400">
                    {currentUser.role === 'admin' ? 'KM' : currentUser.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="hidden sm:block text-left pr-1">
                    <p className="text-xs font-bold text-slate-800 leading-tight flex items-center gap-1">
                      {currentUser.name}
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 fill-emerald-100" />
                    </p>
                    <p className="text-[10px] text-slate-500 truncate max-w-[120px]">
                      {currentUser.role === 'admin' ? 'Surveyor & Admin' : currentUser.role}
                    </p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 top-12 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Signed In As</p>
                      <p className="text-sm font-bold text-slate-900">{currentUser.name}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                        {currentUser.badge}
                      </span>
                    </div>

                    <div className="py-1">
                      <Link
                        href="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-medium transition-colors"
                      >
                        <Shield className="w-4 h-4 text-blue-600" />
                        Surveyor & Admin Portal
                      </Link>
                      <Link
                        href="/explore"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-medium transition-colors"
                      >
                        <Compass className="w-4 h-4 text-slate-500" />
                        Explore Properties
                      </Link>
                    </div>

                    <div className="border-t border-gray-100 pt-2 px-4 pb-2">
                      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                        Switch Persona (Live Demo):
                      </p>
                      <div className="space-y-1">
                        <button
                          onClick={() => handleRoleSwitch('admin')}
                          className={`w-full text-left px-2 py-1 text-xs rounded font-medium flex items-center justify-between ${
                            currentUser.role === 'admin' ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <span>Ing. Kwame Mensah (Admin)</span>
                          {currentUser.role === 'admin' && '✓'}
                        </button>
                        <button
                          onClick={() => handleRoleSwitch('owner')}
                          className={`w-full text-left px-2 py-1 text-xs rounded font-medium flex items-center justify-between ${
                            currentUser.role === 'owner' ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <span>Nana Boateng (Owner)</span>
                          {currentUser.role === 'owner' && '✓'}
                        </button>
                        <button
                          onClick={() => handleRoleSwitch('customer')}
                          className={`w-full text-left px-2 py-1 text-xs rounded font-medium flex items-center justify-between ${
                            currentUser.role === 'customer' ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <span>Dr. Akosua (Buyer)</span>
                          {currentUser.role === 'customer' && '✓'}
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-1">
                      <Link
                        href="/auth"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 font-medium transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out / Change Account
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <motion.div whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
                <Link
                  href="/auth"
                  className="inline-flex items-center justify-center px-4 sm:px-5 py-2 text-sm font-medium text-slate-800 border border-gray-300 hover:border-gray-400 hover:bg-slate-50 rounded-full transition-all duration-200"
                >
                  Sign In
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
