"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Gift, Award, Gamepad2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MWNav() {
    const pathname = usePathname();

    const links = [
        { href: '/mw/dashboard', icon: Home, label: 'Home' },
        { href: '/mw/redeem', icon: Gift, label: 'Redeem' },
        { href: '/mw/games', icon: Gamepad2, label: 'Play' },
        { href: '/mw/leaderboard', icon: Award, label: 'Rank' },
    ];

    return (
        <div className="bg-white border-t border-slate-200 px-6 py-2 pb-6 flex justify-between items-center fixed bottom-0 max-w-md w-full z-10">
            {links.map((link) => {
                const Icon = link.icon;
                const isActive = pathname.startsWith(link.href);
                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                            "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                            isActive ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
                        )}
                    >
                        <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
                        <span className="text-[10px] font-medium">{link.label}</span>
                    </Link>
                );
            })}
        </div>
    );
}
