"use client";

import { useApp } from '@/lib/store';
import { MWNav } from '@/components/mw-nav';
import { useState, useEffect } from 'react';
import { Anchor, Coffee, DollarSign, Heart, Home, Star, RefreshCw, Undo2 } from 'lucide-react';
import { cn } from '@/lib/utils';

// Card types
const ICONS = [Anchor, Coffee, DollarSign, Heart, Home, Star];

export default function MemoryGamePage() {
    const { addPoints } = useApp();
    const [cards, setCards] = useState<{ id: number, iconId: number, flipped: boolean, matched: boolean }[]>([]);
    const [flippedCards, setFlippedCards] = useState<number[]>([]); // indexes
    const [matches, setMatches] = useState(0);
    const [moves, setMoves] = useState(0);
    const [gameWon, setGameWon] = useState(false);

    // Initialize Game
    useEffect(() => {
        startNewGame();
    }, []);

    const startNewGame = () => {
        // Create pairs
        const pairs = [...ICONS, ...ICONS].map((_, i) => ({
            id: i,
            iconId: i % ICONS.length,
            flipped: false,
            matched: false
        }));

        // Shuffle
        for (let i = pairs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
        }

        setCards(pairs);
        setFlippedCards([]);
        setMatches(0);
        setMoves(0);
        setGameWon(false);
    };

    const handleCardClick = (index: number) => {
        // Prevent clicking if already flipped, matched, or if 2 cards already open
        if (cards[index].flipped || cards[index].matched || flippedCards.length >= 2) return;

        // Flip card
        const newCards = [...cards];
        newCards[index].flipped = true;
        setCards(newCards);

        const newFlipped = [...flippedCards, index];
        setFlippedCards(newFlipped);

        // Check Match
        if (newFlipped.length === 2) {
            setMoves(m => m + 1);
            const [firstIndex, secondIndex] = newFlipped;

            if (cards[firstIndex].iconId === cards[secondIndex].iconId) {
                // Match!
                setTimeout(() => {
                    const matchedCards = [...newCards];
                    matchedCards[firstIndex].matched = true;
                    matchedCards[secondIndex].matched = true;
                    setCards(matchedCards);
                    setFlippedCards([]);
                    setMatches(m => {
                        const newM = m + 1;
                        if (newM === ICONS.length) handleWin();
                        return newM;
                    });
                }, 500);
            } else {
                // No Match
                setTimeout(() => {
                    const resetCards = [...newCards];
                    resetCards[firstIndex].flipped = false;
                    resetCards[secondIndex].flipped = false;
                    setCards(resetCards);
                    setFlippedCards([]);
                }, 1000);
            }
        }
    };

    const handleWin = () => {
        setGameWon(true);
        addPoints(30, 'Memory Master');
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-900 text-white pb-24 h-full min-h-screen">
            <div className="p-6 flex justify-between items-center border-b border-slate-800">
                <div>
                    <h1 className="font-bold text-xl">Memory Match</h1>
                    <p className="text-xs text-slate-400">Find all {ICONS.length} pairs</p>
                </div>
                <div className="bg-slate-800 px-4 py-2 rounded-lg text-sm font-mono">
                    Moves: {moves}
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-4">
                {gameWon ? (
                    <div className="text-center animate-in fade-in zoom-in duration-500">
                        <div className="text-6xl mb-4">🎉</div>
                        <h2 className="text-3xl font-bold text-yellow-400 mb-2">You Won!</h2>
                        <p className="text-slate-300 mb-8">Great memory! +30 Points added.</p>
                        <button
                            onClick={startNewGame}
                            className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2 mx-auto"
                        >
                            <RefreshCw className="w-5 h-5" /> Play Again
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-3 w-full max-w-xs aspect-square">
                        {cards.map((card, index) => {
                            const Icon = ICONS[card.iconId];
                            return (
                                <button
                                    key={card.id}
                                    onClick={() => handleCardClick(index)}
                                    className={cn(
                                        "relative w-full h-full rounded-xl transition-all duration-300 transform perspective-1000",
                                        card.flipped || card.matched ? "rotate-y-180" : "bg-slate-700 hover:bg-slate-600 border-2 border-slate-600"
                                    )}
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    <div className={cn(
                                        "absolute inset-0 flex items-center justify-center rounded-xl backface-hidden",
                                        (card.flipped || card.matched) ? "bg-indigo-500" : "invisible"
                                    )}>
                                        {(card.flipped || card.matched) && <Icon className="w-8 h-8 text-white" />}
                                    </div>

                                    {/* Card Back (Hidden when flipped) */}
                                    {!card.flipped && !card.matched && (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-slate-500 text-2xl font-black">?</span>
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            <MWNav />
        </div>
    );
}
