"use client";

import { useApp } from '@/lib/store';
import { MWNav } from '@/components/mw-nav';
import { Shield, Medal } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MWLeaderboardPage() {
    const { users, currentUser } = useApp();

    // Generate dummy users for Top 100 simulation if not enough
    const topUsers = [...users];
    if (topUsers.length < 50) {
        for (let i = 0; i < 50; i++) {
            topUsers.push({
                id: `dummy-${i}`,
                name: `Worker ${9000 + i}`,
                fin: 'XXXX',
                points: Math.floor(Math.random() * 500) + 100, // Random points between 100-600
                loginStreak: Math.floor(Math.random() * 30),
                lastLoginDate: new Date().toISOString()
            })
        }
    }

    // Sort users by points
    const sortedUsers = topUsers.sort((a, b) => b.points - a.points).slice(0, 100);

    // Find my rank
    const myRank = sortedUsers.findIndex(u => u.id === currentUser?.id) + 1;
    const amIInTop100 = myRank > 0;

    return (
        <div className="flex-1 flex flex-col bg-slate-50 pb-20 relative">
            <div className="bg-white p-6 shadow-sm border-b border-slate-200 z-10 sticky top-0">
                <h1 className="text-xl font-bold text-center text-slate-800 flex items-center justify-center gap-2">
                    <Medal className="w-6 h-6 text-yellow-500" />
                    Leaderboard
                </h1>
                <p className="text-center text-slate-400 text-xs mt-1">This Month's Top Earners</p>
            </div>

            <div className="p-4 space-y-3 overflow-y-auto">
                {sortedUsers.map((user, index) => {
                    const isMe = user.id === currentUser?.id;
                    const rank = index + 1;

                    let rankIcon;
                    if (rank === 1) rankIcon = <div className="text-2xl">🥇</div>;
                    else if (rank === 2) rankIcon = <div className="text-2xl">🥈</div>;
                    else if (rank === 3) rankIcon = <div className="text-2xl">🥉</div>;
                    else rankIcon = <div className="font-bold text-slate-400 w-8 text-center">#{rank}</div>;

                    return (
                        <div
                            key={user.id}
                            className={cn(
                                "flex items-center p-4 rounded-xl shadow-sm border transition-all",
                                isMe ? "bg-blue-50 border-blue-200 ring-1 ring-blue-200" : "bg-white border-slate-100"
                            )}
                        >
                            <div className="mr-4 flex-shrink-0 w-8 flex justify-center">
                                {rankIcon}
                            </div>

                            <div className="bg-slate-200 w-10 h-10 rounded-full flex items-center justify-center mr-4 shrink-0">
                                <span className="font-bold text-slate-500">{user.name.charAt(0)}</span>
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="font-bold text-slate-800 flex items-center truncate">
                                    <span className="truncate">{user.name}</span>
                                    {isMe && <span className="ml-2 text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full shrink-0">YOU</span>}
                                </div>
                                <div className="text-xs text-slate-400">Streak: {user.loginStreak} days</div>
                            </div>

                            <div className="font-black text-slate-700 ml-2">
                                {user.points} <span className="text-[10px] font-normal text-slate-400">pts</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Sticky User Rank Footer if not visible */}
            {currentUser && (!amIInTop100) && (
                <div className="fixed bottom-[70px] left-0 right-0 max-w-md mx-auto px-4">
                    <div className="bg-slate-800 text-white p-4 rounded-xl shadow-lg flex items-center">
                        <div className="font-bold text-slate-400 w-8 text-center mr-4">#??</div>
                        <div className="flex-1">
                            <div className="font-bold">You are unranked</div>
                            <div className="text-xs text-slate-400">Keep earning points to join the top 100!</div>
                        </div>
                        <div className="font-bold">{currentUser.points} pts</div>
                    </div>
                </div>
            )}
            <MWNav />
        </div>
    );
}
