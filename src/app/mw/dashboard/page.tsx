"use client";

import { useApp } from '@/lib/store';
import { MWNav } from '@/components/mw-nav';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { QrCode, TrendingUp, Sparkles, LogOut } from 'lucide-react';

export default function MWDashboard() {
    const { currentUser, logout, addPoints } = useApp();
    const router = useRouter();
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        if (!currentUser) {
            router.push('/mw');
        }
    }, [currentUser, router]);

    if (!currentUser) return null;

    const handleMorningScan = () => {
        // Simulate scanning at MOM center
        if (confirm("Simulate scanning FIN at MOM Center scanner?")) {
            addPoints(10, 'Daily Check-in');
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 2000);
            alert("Success! +10 Points awarded.");
        }
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-50 relative">
            {/* Header */}
            <div className="bg-blue-600 text-white p-6 pb-12 rounded-b-[2rem] shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-400/20 rounded-full -ml-8 -mb-8 blur-lg"></div>

                <div className="flex justify-between items-start mb-6">
                    <div>
                        <p className="text-blue-100 text-sm">Welcome back,</p>
                        <h1 className="text-2xl font-bold">{currentUser.name}</h1>
                    </div>
                    <button
                        onClick={() => { logout(); router.push('/mw'); }}
                        className="text-blue-200 hover:text-white bg-white/10 p-2 rounded-full backdrop-blur-sm"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium text-blue-50 flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                        Work Pass Active
                    </div>
                    <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium text-blue-50">
                        FIN: {currentUser.fin}
                    </div>
                </div>
            </div>

            {/* Points Card */}
            <div className="px-6 -mt-8 mb-6">
                <div className="bg-white p-5 rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Total Points</p>
                        <div className="text-3xl font-black text-slate-800 flex items-baseline gap-1">
                            {currentUser.points}
                            <span className="text-sm font-normal text-slate-400">pts</span>
                        </div>
                    </div>
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-500">
                        <Sparkles className="w-6 h-6 fill-current" />
                    </div>
                </div>
            </div>

            {/* Main Actions */}
            <div className="px-6 space-y-4 mb-24 overflow-y-auto">
                <h3 className="font-semibold text-slate-700">Quick Actions</h3>

                <button
                    onClick={handleMorningScan}
                    className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white p-4 rounded-xl shadow-lg shadow-teal-500/20 flex items-center gap-4 transition-transform active:scale-95 group"
                >
                    <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center">
                        <QrCode className="w-6 h-6" />
                    </div>
                    <div className="text-left flex-1">
                        <div className="font-bold">Scan In</div>
                        <div className="text-teal-100 text-xs text-opacity-90">Simulate daily entry scan</div>
                    </div>
                    <div className="bg-white text-teal-600 text-xs font-bold px-3 py-1 rounded-full flex items-center">
                        +10 <span className="text-[10px] ml-0.5">PTS</span>
                    </div>
                </button>

                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => router.push('/mw/games')} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 active:scale-95 transition-transform text-left hover:border-blue-300">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-3">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <div className="font-semibold text-slate-700 text-sm">Play Games</div>
                        <div className="text-xs text-slate-400 mt-1">Earn bonus points</div>
                    </button>

                    <button onClick={() => router.push('/mw/leaderboard')} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 active:scale-95 transition-transform text-left hover:border-blue-300">
                        <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center text-rose-600 mb-3">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <div className="font-semibold text-slate-700 text-sm">Leaderboard</div>
                        <div className="text-xs text-slate-400 mt-1">See top earners</div>
                    </button>
                </div>

                {/* Recent Activity Mini */}
                <div className="mt-6">
                    <h3 className="font-semibold text-slate-700 mb-3">Recent Vouchers</h3>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 text-center">
                        <p className="text-slate-400 text-sm">No vouchers redeemed yet.</p>
                        <button onClick={() => router.push('/mw/redeem')} className="text-blue-500 text-sm font-medium mt-2 hover:underline">
                            Browse Rewards
                        </button>
                    </div>
                </div>
            </div>

            <MWNav />
        </div>
    );
}
