"use client";

import { useApp } from '@/lib/store';
import { MWNav } from '@/components/mw-nav';
import { useState } from 'react';
import { Dices, Trophy, Zap } from 'lucide-react';

export default function MWGamesPage() {
    const { addPoints } = useApp();
    const [isSpinning, setIsSpinning] = useState(false);
    const [lastWin, setLastWin] = useState<number | null>(null);

    const handlePlay = () => {
        if (isSpinning) return;
        setIsSpinning(true);
        setLastWin(null);

        // Simulate game
        setTimeout(() => {
            const points = Math.floor(Math.random() * 5) * 5 + 5; // 5, 10, 15...
            addPoints(points, 'Mini-Game Win');
            setLastWin(points);
            setIsSpinning(false);
        }, 2000);
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-900 text-white pb-20">
            <div className="p-6 text-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Arcade Zone</h1>
                <p className="text-slate-400 text-sm">Play daily to earn bonus points!</p>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
                <div className="relative">
                    <div className={`w-48 h-48 rounded-full border-4 border-purple-500 flex items-center justify-center bg-slate-800 shadow-[0_0_50px_rgba(168,85,247,0.4)] ${isSpinning ? 'animate-spin' : ''}`}>
                        <Dices className="w-20 h-20 text-purple-400" />
                    </div>
                    {lastWin && !isSpinning && (
                        <div className="absolute inset-0 flex items-center justify-center animate-bounce">
                            <span className="bg-yellow-400 text-black font-black text-3xl px-4 py-2 rounded-xl shadow-lg border-2 border-white transform rotate-6">
                                +{lastWin} PTS!
                            </span>
                        </div>
                    )}
                </div>

                <button
                    onClick={handlePlay}
                    disabled={isSpinning}
                    className="w-full max-w-xs bg-gradient-to-r from-purple-600 to-pink-600 p-4 rounded-xl font-bold shadow-lg shadow-purple-900/50 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isSpinning ? (
                        <>Pending...</>
                    ) : (
                        <>
                            <Zap className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            Spin & Win
                        </>
                    )}
                </button>

                <div className="grid grid-cols-2 gap-4 w-full">
                    <a href="/mw/games/memory" className="bg-slate-800 p-4 rounded-xl text-center hover:bg-slate-700 transition-colors border border-slate-700">
                        <div className="w-8 h-8 bg-blue-500/20 rounded-full mx-auto mb-2 flex items-center justify-center text-blue-400">
                            <Dices className="w-5 h-5" />
                        </div>
                        <div className="text-xs font-bold text-white">Memory Match</div>
                        <div className="text-[10px] text-green-400">Active (+30pts)</div>
                    </a>

                    <a href="/mw/games/quiz" className="bg-slate-800 p-4 rounded-xl text-center hover:bg-slate-700 transition-colors border border-slate-700">
                        <div className="w-8 h-8 bg-purple-500/20 rounded-full mx-auto mb-2 flex items-center justify-center text-purple-400">
                            <Trophy className="w-5 h-5" />
                        </div>
                        <div className="text-xs font-bold text-white">Quiz Whiz</div>
                        <div className="text-[10px] text-green-400">Active (+20pts)</div>
                    </a>
                </div>
            </div>

            <MWNav />
        </div>
    );
}
