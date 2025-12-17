"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store';
import { Scan, UserCircle } from 'lucide-react';

export default function MWLoginPage() {
    const router = useRouter();
    const { login, users } = useApp();
    const [isScanning, setIsScanning] = useState(false);

    const handleSimulateScan = (fin: string) => {
        setIsScanning(true);
        // Simulate scan delay
        setTimeout(() => {
            const success = login(fin);
            if (success) {
                router.push('/mw/dashboard');
            } else {
                alert('Login failed');
                setIsScanning(false);
            }
        }, 1500);
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50">
            <div className="mb-10 text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
                    <Scan className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-slate-800">MOM Rewards</h1>
                <p className="text-slate-500">Scan to check your points</p>
            </div>

            <div className="w-full space-y-4">
                {isScanning ? (
                    <div className="flex flex-col items-center py-12 animate-pulse">
                        <Scan className="w-12 h-12 text-blue-500 mb-4 animate-spin-slow" />
                        <p className="text-blue-600 font-medium">Scanning FIN Card...</p>
                    </div>
                ) : (
                    <>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Simulate Scan</h3>
                            <div className="space-y-3">
                                {users.map((user) => (
                                    <button
                                        key={user.id}
                                        onClick={() => handleSimulateScan(user.fin)}
                                        className="w-full flex items-center p-3 rounded-lg border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group"
                                    >
                                        <UserCircle className="w-10 h-10 text-slate-300 group-hover:text-blue-500 mr-3" />
                                        <div className="text-left">
                                            <div className="font-medium text-slate-700">{user.name}</div>
                                            <div className="text-xs text-slate-400">{user.fin}</div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <p className="text-xs text-center text-slate-400 mt-6">
                            Use this demo to simulate the physical scanning process at an MOM center.
                        </p>

                        <div className="text-center mt-4">
                            <button
                                onClick={() => {
                                    if (confirm("Reset local data to see new users?")) {
                                        localStorage.removeItem('mom_demo_data');
                                        window.location.reload();
                                    }
                                }}
                                className="text-[10px] text-slate-400 border border-slate-200 px-3 py-1 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors"
                            >
                                Reset Demo Data
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
