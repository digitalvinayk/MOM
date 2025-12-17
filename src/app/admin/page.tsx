"use client";

import { useApp } from '@/lib/store';
import { DollarSign, Tag, Users, TrendingUp } from 'lucide-react';

export default function AdminDashboardPage() {
    const { users, redemptions, vouchers } = useApp();

    const totalPointsAwarded = users.reduce((acc, u) => acc + u.points, 0); // Current simplistic view
    const totalRedeemed = redemptions.filter(r => r.status === 'redeemed').length;

    const totalValueRedeemed = redemptions
        .filter(r => r.status === 'redeemed')
        .reduce((acc, r) => {
            const v = vouchers.find(v => v.id === r.voucherId);
            return acc + (v ? v.value : 0);
        }, 0);

    const stats = [
        {
            label: 'Total Active Users',
            value: users.length,
            icon: Users,
            color: 'bg-blue-500'
        },
        {
            label: 'Vouchers Redeemed',
            value: totalRedeemed,
            icon: Tag,
            color: 'bg-emerald-500'
        },
        {
            label: 'Value Distributed',
            value: `$${totalValueRedeemed.toFixed(2)}`,
            icon: DollarSign,
            color: 'bg-amber-500'
        },
        {
            label: 'Points in Circulation',
            value: totalPointsAwarded.toLocaleString(),
            icon: TrendingUp,
            color: 'bg-purple-500'
        },
    ];

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Program Overview</h1>
                <p className="text-slate-500">Real-time metrics for MOM Rewards System.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${stat.color} shadow-${stat.color.replace('bg-', '')}/30`}>
                                <Icon className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
                                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold text-slate-800 mb-4">System Status</h2>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    All Systems Operational
                </div>
            </div>
        </div>
    );
}
