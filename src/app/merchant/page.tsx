"use client";

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { Merchant } from '@/lib/types';
import { ScanLine, CheckCircle, XCircle } from 'lucide-react';

export default function MerchantScanPage() {
    const { merchants, verifyRedemption } = useApp();
    const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
    const [qrInput, setQrInput] = useState('');
    const [verificationResult, setVerificationResult] = useState<{ success: boolean; message: string } | null>(null);

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedMerchant) return;

        const result = verifyRedemption(qrInput, selectedMerchant.id);
        setVerificationResult(result);
    };

    if (!selectedMerchant) {
        return (
            <div className="flex h-full items-center justify-center p-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-md w-full">
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">Merchant Login</h1>
                    <p className="text-slate-500 mb-6">Select your store to start scanning vouchers.</p>

                    <div className="space-y-3">
                        {merchants.map(merchant => (
                            <button
                                key={merchant.id}
                                onClick={() => setSelectedMerchant(merchant)}
                                className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50 transition-all font-medium text-slate-700"
                            >
                                {merchant.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Scan Vouchers</h1>
                    <p className="text-slate-500">Enter user QR code to redeem.</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600">
                    Store: <span className="text-teal-600 font-bold">{selectedMerchant.name}</span>
                </div>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <form onSubmit={handleVerify} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">QR Code ID</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={qrInput}
                                    onChange={(e) => setQrInput(e.target.value)}
                                    placeholder="e.g. MOM-u1-v1-abc12"
                                    className="flex-1 p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="bg-teal-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-teal-700 transition-colors flex items-center gap-2"
                                >
                                    <ScanLine className="w-5 h-5" />
                                    Verify
                                </button>
                            </div>
                        </div>
                        <p className="text-xs text-slate-400">
                            * In a real device, this would use the camera. For this demo, copy the code from the MW App user's wallet.
                        </p>
                    </form>

                    {verificationResult && (
                        <div className={`mt-6 p-4 rounded-xl border flex items-start gap-3 ${verificationResult.success ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                            {verificationResult.success ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                            <div>
                                <h4 className="font-bold">{verificationResult.success ? 'Success!' : 'Error'}</h4>
                                <p className="text-sm">{verificationResult.message}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-teal-900 text-teal-50 p-6 rounded-2xl">
                    <h3 className="font-bold text-xl mb-4 text-white">Instructions</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex gap-3">
                            <span className="bg-teal-800 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold shrink-0">1</span>
                            Ask MW to present QR Code from their app.
                        </li>
                        <li className="flex gap-3">
                            <span className="bg-teal-800 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold shrink-0">2</span>
                            Enter the alphanumeric code shown below the QR.
                        </li>
                        <li className="flex gap-3">
                            <span className="bg-teal-800 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold shrink-0">3</span>
                            Click Verify. If valid, the system will mark it as used and log the transaction.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
