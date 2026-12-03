'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Shield,
  MapPin,
  Building,
  KeyRound,
  FileCheck,
  Scale,
} from 'lucide-react';
import { UserRole } from '@/types';

export default function AuthPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [role, setRole] = useState<UserRole>('surveyor');
  const [email, setEmail] = useState('kwame.mensah@cadastre.impacthaven.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleDemoFill = (selectedRole: UserRole) => {
    setRole(selectedRole);
    if (selectedRole === 'surveyor' || selectedRole === 'admin') {
      setEmail('kwame.mensah@cadastre.impacthaven.com');
      setPassword('adminPass2025!');
      setFullName('Ing. Kwame Mensah');
    } else if (selectedRole === 'owner') {
      setEmail('nana.boateng@example.com');
      setPassword('ownerPass2025!');
      setFullName('Nana Yaw Boateng');
    } else {
      setEmail('akosua.serwaa@example.com');
      setPassword('buyerPass2025!');
      setFullName('Dr. Akosua Serwaa');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const userObj = {
      name: fullName || (role === 'admin' || role === 'surveyor' ? 'Ing. Kwame Mensah' : role === 'owner' ? 'Nana Yaw Boateng' : 'Dr. Akosua Serwaa'),
      role: role === 'surveyor' ? 'admin' : role,
      badge:
        role === 'admin' || role === 'surveyor'
          ? 'Licensed Cadastral Surveyor & Admin'
          : role === 'owner'
          ? 'Registered Property Owner'
          : 'Verified Buyer / Investor',
      email,
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem('impact_haven_current_user', JSON.stringify(userObj));
    }

    setTimeout(() => {
      setLoading(false);
      if (role === 'admin' || role === 'surveyor') {
        router.push('/admin');
      } else {
        router.push('/explore');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left Architectural Trust Panel (Image 5 Left Side) */}
      <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-12 overflow-hidden text-white bg-slate-950">
        {/* Background Image with Dark Vignette */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-950/90" />

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md">
              <ShieldCheck className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <p className="font-extrabold text-lg tracking-tight">Impact Haven</p>
              <p className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold">
                Survey & Title Registry
              </p>
            </div>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800">
            <Shield className="w-3.5 h-3.5" />
            Licensed Cadastral Portal
          </span>
        </div>

        {/* Center Quote Card */}
        <div className="relative z-10 bg-slate-900/90 backdrop-blur-md rounded-3xl p-7 border border-slate-800 shadow-2xl my-auto">
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold block mb-3">
            ▲ Physical Title Assurance
          </span>
          <blockquote className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed">
            “Every plot measured. Every building verified. Track your property survey and buyer inquiries in one institutional-grade space.”
          </blockquote>

          <div className="mt-6 flex items-center justify-between pt-5 border-t border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-900/60 border border-emerald-500 text-emerald-300 font-bold flex items-center justify-center text-xs">
                KM
              </div>
              <div>
                <p className="text-xs font-bold text-white">Ing. Kwame Mensah</p>
                <p className="text-[10px] text-slate-400">Licensed GhIS Cadastral Officer • Reg. 4418</p>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              GhIS Active
            </span>
          </div>
        </div>

        {/* Bottom 3 Trust Cards */}
        <div className="relative z-10 space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-emerald-400 font-bold block">GPS Pinned</span>
              <p className="text-[11px] text-slate-300 mt-0.5">100% Boundary Validated</p>
            </div>
            <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-emerald-400 font-bold block">Govt. Direct</span>
              <p className="text-[11px] text-slate-300 mt-0.5">Lands Comm. Live Search</p>
            </div>
            <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-emerald-400 font-bold block">Settlement</span>
              <p className="text-[11px] text-slate-300 mt-0.5">Secured Diaspora Escrow</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-900">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Accra Central Cadastral Server • Operational
            </span>
            <span className="font-semibold tracking-wider">REPUBLIC OF GHANA</span>
          </div>
        </div>
      </div>

      {/* Right Login / Signup Form (Image 5 Right Side) */}
      <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-12 lg:p-16 max-w-2xl mx-auto w-full">
        {/* Top Link & Security Badge */}
        <div className="flex items-center justify-between pb-6">
          <Link
            href="/"
            className="text-xs font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1.5 transition-colors"
          >
            <span>← Back to Impact Haven</span>
          </Link>
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            SECURE HTTPS
          </span>
        </div>

        {/* Main Form Body */}
        <div className="my-auto space-y-6">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {tab === 'signin' ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Sign in to access your verified survey dossiers, book site inspections, or manage listed title deeds.
            </p>
          </div>

          {/* SignIn / Create Account Tab Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-gray-200">
            <button
              type="button"
              onClick={() => setTab('signin')}
              className={`relative flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                tab === 'signin'
                  ? 'text-slate-900'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab === 'signin' && (
                <motion.div
                  layoutId="auth-active-tab"
                  className="absolute inset-0 bg-white rounded-xl shadow-sm -z-0"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative z-10">Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('signup')}
              className={`relative flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                tab === 'signup'
                  ? 'text-slate-900'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab === 'signup' && (
                <motion.div
                  layoutId="auth-active-tab"
                  className="absolute inset-0 bg-white rounded-xl shadow-sm -z-0"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative z-10">Create Account</span>
            </button>
          </div>

          {/* Demo Login Quick Switchers */}
          <div className="bg-blue-50/70 p-3.5 rounded-2xl border border-blue-200/80 space-y-2">
            <p className="text-[11px] font-bold text-blue-900 flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5 text-blue-600" />
              Quick Demo Personas (One-Click Auto-Fill):
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoFill('surveyor')}
                className={`py-1.5 px-2 rounded-xl text-[10px] font-bold transition-all ${
                  role === 'surveyor'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-blue-100 border border-blue-200'
                }`}
              >
                Surveyor / Admin
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('owner')}
                className={`py-1.5 px-2 rounded-xl text-[10px] font-bold transition-all ${
                  role === 'owner'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-blue-100 border border-blue-200'
                }`}
              >
                Property Owner
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('customer')}
                className={`py-1.5 px-2 rounded-xl text-[10px] font-bold transition-all ${
                  role === 'customer'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-blue-100 border border-blue-200'
                }`}
              >
                Buyer / Customer
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Account Role Selector */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Select Account Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('owner')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                    role === 'owner'
                      ? 'border-blue-600 bg-blue-50/80 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-gray-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span className="text-xs font-bold">Property Owner</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('surveyor')}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2.5 transition-all ${
                    role === 'surveyor' || role === 'admin'
                      ? 'border-blue-600 bg-blue-50/80 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-gray-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-bold">Staff / Surveyor</span>
                  </div>
                  <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded">
                    GhIS
                  </span>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {tab === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nana Kwame Boateng"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number (WhatsApp Verified)
                    </label>
                    <input
                      type="tel"
                      placeholder="+233 24 456 7890"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address or Phone Number
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. kwame@example.com or +233 24 456 7890"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">Password</label>
                <button
                  type="button"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 bg-slate-50/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember device checkbox */}
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-600 select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
              />
              <span>Remember this device for 30 days</span>
            </label>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>
                {loading
                  ? 'Authenticating...'
                  : tab === 'signin'
                  ? 'Sign In to Haven Portal →'
                  : 'Create Impact Haven Account →'}
              </span>
            </motion.button>

            {/* Or Continue With Google */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 text-slate-400 font-semibold text-[10px] tracking-wider">
                  OR CONTINUE WITH
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-2.5 rounded-xl border border-gray-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.87c2.26-2.09 3.57-5.17 3.57-9.15z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3.05c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.25v3.15C3.25 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.25C.45 8.22 0 10.05 0 12s.45 3.78 1.25 5.39l4.02-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.25 2.64 1.25 6.61l4.02 3.15c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </form>
        </div>

        {/* Footer Security Badges */}
        <div className="pt-6 border-t border-gray-100 text-center space-y-1">
          <p className="text-[11px] text-slate-500 flex items-center justify-center gap-2">
            <span>🔒 256-Bit Cadastre Encryption</span>
            <span>•</span>
            <span>Act 843 Compliant (DPA 2012)</span>
          </p>
          <p className="text-[10px] text-slate-400">
            Need verification assistance? Call the Cadastral Helpdesk:{' '}
            <a href="tel:+233302789400" className="text-blue-600 font-bold hover:underline">
              +233 (0) 302 789 400
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
