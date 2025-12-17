"use client";

import { useApp } from '@/lib/store';
import { CheckCircle } from 'lucide-react';

export default function MerchantHistoryPage() {
    const { redemptions, vouchers, users } = useApp();

    // In a real app we'd filter by logged in merchant. 
    // For demo, we'll just show all redeemed vouchers that have a merchantId (meaning they were scanned).
    const history = redemptions.filter(r => r.status === 'redeemed' && r.merchantId);

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Transaction History</h1>
                <p className="text-slate-500">View recent redemptions and verifications.</p>
            </header>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Time</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Voucher</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Value</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">User FIN</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {history.length > 0 ? (
                                history.map(record => {
                                    const voucher = vouchers.find(v => v.id === record.voucherId);
                                    const user = users.find(u => u.id === record.userId);

                                    return (
                                        <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 text-sm text-slate-500">
                                                {new Date(record.redeemedAt!).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 font-medium text-slate-900">
                                                {voucher?.title || 'Unknown Voucher'}
                                            </td>
                                            <td className="px-6 py-4 font-bold text-slate-900">
                                                ${voucher?.value.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                                                {user ? user.fin : 'Unknown'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                                    <CheckCircle className="w-3 h-3" />
                                                    Verified
                                                </span>
                                            </td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                        No transactions recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
