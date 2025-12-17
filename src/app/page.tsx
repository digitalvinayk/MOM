"use client";

import Link from "next/link";
import { ArrowRight, Smartphone, Store, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-white">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
          MOM Rewards System
        </h1>
        <p className="text-slate-400 max-w-md mx-auto">
          choose a portal to launch the simulation
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl">
        {/* MW App Card */}
        <Link
          href="/mw"
          className="group relative bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10"
        >
          <div className="bg-blue-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
            <Smartphone className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-2xl font-semibold mb-2 text-blue-100">MW App</h2>
          <p className="text-slate-400 mb-6">
            Mobile view for Migrant Workers to scan, earn points, and redeem vouchers.
          </p>
          <div className="flex items-center text-blue-400 font-medium">
            Launch Simulation <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Merchant Portal Card */}
        <Link
          href="/merchant"
          className="group relative bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-teal-500/10"
        >
          <div className="bg-teal-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
            <Store className="w-8 h-8 text-teal-400" />
          </div>
          <h2 className="text-2xl font-semibold mb-2 text-teal-100">Merchant Portal</h2>
          <p className="text-slate-400 mb-6">
            Desktop view for merchants to scan QR codes and verify redemptions.
          </p>
          <div className="flex items-center text-teal-400 font-medium">
            Access Portal <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Admin Dashboard Card */}
        <Link
          href="/admin"
          className="group relative bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10"
        >
          <div className="bg-purple-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
            <ShieldCheck className="w-8 h-8 text-purple-400" />
          </div>
          <h2 className="text-2xl font-semibold mb-2 text-purple-100">MOM / DASL Admin</h2>
          <p className="text-slate-400 mb-6">
            Master portal for MOM staff and DASL admins to track reconciliations.
          </p>
          <div className="flex items-center text-purple-400 font-medium">
            View Dashboard <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>

      <div className="mt-16 flex flex-col items-center gap-4">
        <p className="text-slate-500 text-sm">
          Use a mobile viewport for the best experience with the MW App.
        </p>

        <button
          onClick={() => {
            if (confirm("Reset all demo data? This will clear local storage and reload the new user list.")) {
              localStorage.removeItem('mom_demo_data');
              window.location.reload();
            }
          }}
          className="text-xs text-slate-600 hover:text-red-400 transition-colors border border-slate-800 hover:border-red-900 px-3 py-1 rounded-full"
        >
          Reset Demo Data
        </button>
      </div>
    </main>
  );
}
