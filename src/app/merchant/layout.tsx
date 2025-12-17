"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Store, ScanLine, FileClock, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MerchantLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const navItems = [
        { href: '/merchant', icon: ScanLine, label: 'Scan Voucher' },
        { href: '/merchant/history', icon: FileClock, label: 'History' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <div className="flex items-center gap-2 font-bold text-xl text-teal-400">
                        <Store className="w-6 h-6" />
                        <span>Merchant</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">Partner Portal</div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-teal-600/10 text-teal-400"
                                        : "text-slate-400 hover:text-white hover:bg-slate-800"
                                )}
                            >
                                <Icon className="w-5 h-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-500 hover:text-white transition-colors">
                        <LogOut className="w-5 h-5" />
                        Exit Portal
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {children}
            </main>
        </div>
    );
}
