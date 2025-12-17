"use client";

import { useApp } from '@/lib/store';
import { ArrowDownRight } from 'lucide-react';

export default function AdminReconciliationPage() {
    const { redemptions, vouchers, merchants } = useApp();

    // Aggregate by merchant
    const merchantStats = merchants.map(m => {
        const merchantRedemptions = redemptions.filter(r => r.merchantId === m.id && r.status === 'redeemed');
        const totalValue = merchantRedemptions.reduce((acc, r) => {
            const v = vouchers.find(v => v.id === r.voucherId);
            return acc + (v ? v.value : 0);
        }, 0);

        return {
            ...m,
            count: merchantRedemptions.length,
            totalValue
        };
    });

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <header className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Reconciliation</h1>
                    <p className="text-slate-500">Merchant settlements and payment tracking.</p>
                </div>
                <button
                    onClick={() => alert("Simulating CSV Export...")}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                    <ArrowDownRight className="w-4 h-4" />
                    Export CSV
                </button>
            </header>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Merchant Name</th>
                            <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Merchant ID</th>
                            <th className="px-6 py-4 font-semibold text-slate-600 text-sm text-right">Total Claims</th>
                            <th className="px-6 py-4 font-semibold text-slate-600 text-sm text-right">Total Payable (SGD)</th>
                            <th className="px-6 py-4 font-semibold text-slate-600 text-sm text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {merchantStats.map(stat => (
                            <tr key={stat.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-900">{stat.name}</td>
                                <td className="px-6 py-4 text-slate-500 font-mono text-xs">{stat.id}</td>
                                <td className="px-6 py-4 text-slate-700 text-right">{stat.count}</td>
                                <td className="px-6 py-4 font-bold text-slate-900 text-right">${stat.totalValue.toFixed(2)}</td>
                                <td className="px-6 py-4 text-center">
                                    <span className="inline-block px-2 py-1 rounded-md bg-amber-100 text-amber-700 text-xs font-bold">
                                        Pending Settlement
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="bg-slate-50 font-bold text-slate-900">
                        <tr>
                            <td className="px-6 py-4" colSpan={2}>Total</td>
                            <td className="px-6 py-4 text-right">
                                {merchantStats.reduce((acc, m) => acc + m.count, 0)}
                            </td>
                            <td className="px-6 py-4 text-right">
                                ${merchantStats.reduce((acc, m) => acc + m.totalValue, 0).toFixed(2)}
                            </td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
}
