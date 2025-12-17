"use client";

import { useApp } from '@/lib/store';
import { MWNav } from '@/components/mw-nav';
import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Ticket, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';


export default function MWRedeemPage() {
    const { currentUser, vouchers, redemptions, redeemVoucher } = useApp();
    const [activeTab, setActiveTab] = useState<'shop' | 'wallet'>('shop');

    if (!currentUser) return null; // Or redirect

    const myRedemptions = redemptions.filter(r => r.userId === currentUser.id && r.status === 'active');
    const usedRedemptions = redemptions.filter(r => r.userId === currentUser.id && r.status === 'redeemed');

    const handleRedeem = (voucherId: string) => {
        if (confirm("Spend points to redeem this voucher?")) {
            redeemVoucher(voucherId);
            setActiveTab('wallet');
        }
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-50 mb-14">
            <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
                <h1 className="text-lg font-bold text-center text-slate-800">Rewards</h1>
                <div className="flex bg-slate-100 p-1 rounded-xl mt-4">
                    <button
                        onClick={() => setActiveTab('shop')}
                        className={cn(
                            "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                            activeTab === 'shop' ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"
                        )}
                    >
                        Redeem Points
                    </button>
                    <button
                        onClick={() => setActiveTab('wallet')}
                        className={cn(
                            "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                            activeTab === 'wallet' ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"
                        )}
                    >
                        My Wallet
                    </button>
                </div>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto">
                {activeTab === 'shop' && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm px-2">
                            <span className="text-slate-500">Available Points</span>
                            <span className="font-bold text-slate-800 bg-amber-100 text-amber-600 px-3 py-1 rounded-full">{currentUser.points} pts</span>
                        </div>

                        {vouchers.map(voucher => {
                            const affordable = currentUser.points >= voucher.cost;
                            return (
                                <div key={voucher.id} className={cn("bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-3", !affordable && "opacity-60")}>
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="font-bold text-slate-800">{voucher.title}</h3>
                                            <p className="text-xs text-slate-500 mt-1">{voucher.description}</p>
                                        </div>
                                        <div className="bg-slate-50 p-2 rounded-lg text-center min-w-[60px]">
                                            <span className="block text-lg font-bold text-slate-900">${voucher.value}</span>
                                            <span className="text-[10px] text-slate-400">SGD</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                                        <span className="font-semibold text-amber-500 text-sm">{voucher.cost} pts</span>
                                        <button
                                            onClick={() => handleRedeem(voucher.id)}
                                            disabled={!affordable}
                                            className={cn(
                                                "text-xs px-4 py-2 rounded-lg font-bold transition-colors",
                                                affordable ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-slate-200 text-slate-400 cursor-not-allowed"
                                            )}
                                        >
                                            {affordable ? 'Redeem Now' : 'Not Enough Points'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {activeTab === 'wallet' && (
                    <div className="space-y-6">
                        {myRedemptions.length === 0 && usedRedemptions.length === 0 && (
                            <div className="text-center py-10 text-slate-400">
                                <Ticket className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                <p>No vouchers yet.</p>
                            </div>
                        )}

                        {myRedemptions.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Vouchers</h3>
                                {myRedemptions.map(r => {
                                    const voucher = vouchers.find(v => v.id === r.voucherId);
                                    if (!voucher) return null;
                                    return (
                                        <div key={r.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                            <div className="p-4 bg-slate-800 text-white flex justify-between items-center">
                                                <h4 className="font-bold">{voucher.title}</h4>
                                                <span className="bg-white/20 text-xs px-2 py-1 rounded">${voucher.value}</span>
                                            </div>
                                            <div className="p-6 flex flex-col items-center gap-4 bg-white">
                                                <QRCodeSVG value={r.qrCode} size={150} />
                                                <div className="text-center">
                                                    <p className="text-xs text-slate-400 mb-1">Show to Merchant</p>
                                                    <code className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{r.qrCode}</code>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {usedRedemptions.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">History</h3>
                                {usedRedemptions.map(r => {
                                    const voucher = vouchers.find(v => v.id === r.voucherId);
                                    if (!voucher) return null;
                                    return (
                                        <div key={r.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between opacity-75">
                                            <div>
                                                <h4 className="font-medium text-slate-700 text-sm line-through decoration-slate-400">{voucher.title}</h4>
                                                <p className="text-xs text-slate-500 mt-1 flex items-center">
                                                    <CheckCircle className="w-3 h-3 mr-1 text-green-500" /> Redeemed
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-xs text-slate-400 block">{new Date(r.redeemedAt!).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}
            </div>

            <MWNav />
        </div>
    );
}
