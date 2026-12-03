import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Phone, CheckCircle, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50 border-t border-gray-200/80 pt-10 pb-8 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Survey & Title Verification Guarantee Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-50/80 via-slate-50 to-emerald-50/70 border border-emerald-300/80 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-sm border border-emerald-100 flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Survey & Title Verification Guarantee
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Every square meter boundary verified by licensed cadastral surveyors and Ghana Lands Commission records.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0 self-start md:self-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-400/90 text-slate-900 tracking-wider shadow-sm uppercase">
              <CheckCircle className="w-3.5 h-3.5" />
              Licensed Cadastre Verified
            </span>
          </div>
        </div>

        {/* 4-Column Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Col 1: Brand & Liaison */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                Impact Haven
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed pr-2">
              The sovereign real estate liaison platform in Ghana. Bridging institutional diaspora capital, verified physical boundary audits, and authenticated land registries.
            </p>
            <div className="pt-2">
              <a
                href="tel:+233302789400"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +233 (0) 302 789 400
              </a>
            </div>
          </div>

          {/* Col 2: Regional Coverage */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Regional Coverage
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-500">
              <li>
                <Link href="/explore?neighborhood=Accra" className="hover:text-blue-600 transition-colors">
                  Greater Accra (Airport, Cantonments, East Legon)
                </Link>
              </li>
              <li>
                <Link href="/explore?neighborhood=Takoradi" className="hover:text-blue-600 transition-colors">
                  Western Region (Sekondi-Takoradi Coastal Belt)
                </Link>
              </li>
              <li>
                <span className="text-slate-400">Ashanti Region (Kumasi Metro & Ahodwo)</span>
              </li>
              <li>
                <span className="text-slate-400">Eastern Ridge & Aburi Hills Corridor</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Platform */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Platform
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-500">
              <li>
                <Link href="/#how-it-works" className="hover:text-blue-600 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/properties/IH-TK-0418" className="hover:text-blue-600 transition-colors">
                  Cadastral Inspection Reports
                </Link>
              </li>
              <li>
                <Link href="/list-with-us" className="hover:text-blue-600 transition-colors">
                  Diaspora Liaison Desk
                </Link>
              </li>
              <li>
                <Link href="/list-with-us" className="hover:text-blue-600 transition-colors">
                  Submit Property for Verification
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verification Hotline */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Verification Hotline
            </h5>
            <p className="text-xs text-slate-500">
              Reach our cadastral audit division directly for title searches and coordinate lookups.
            </p>
            <div className="bg-slate-100/90 rounded-xl p-3 border border-slate-200 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                <span>Desk Hours (GMT):</span>
              </div>
              <p className="text-slate-600 font-mono text-[11px]">Mon - Fri: 08:00 - 17:30</p>
              <p className="text-slate-600 font-mono text-[11px]">Sat: 09:00 - 14:00</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Protocols */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2025 Impact Haven Real Estate Liaison Ltd. Ghana. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-600 transition-colors cursor-pointer">
              Lands Commission Protocols
            </span>
            <span className="hover:text-slate-600 transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-slate-600 transition-colors cursor-pointer">
              Terms of Conveyance
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
