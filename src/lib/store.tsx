"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Voucher, Redemption, Transaction, Merchant } from './types';

interface AppState {
    currentUser: User | null;
    users: User[];
    vouchers: Voucher[];
    redemptions: Redemption[];
    transactions: Transaction[];
    merchants: Merchant[];
    login: (fin: string) => boolean;
    logout: () => void;
    addPoints: (amount: number, description: string) => void;
    redeemVoucher: (voucherId: string) => void;
    verifyRedemption: (qrCode: string, merchantId: string) => { success: boolean; message: string };
    resetDemo: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

// Mock Data
const INITIAL_USERS: User[] = [
    { id: 'u1', name: 'Tan Wei Ming', fin: 'G1234567X', points: 150, loginStreak: 3, lastLoginDate: new Date().toISOString() },
    { id: 'u2', name: 'Siti Nur Aishah', fin: 'G7654321Z', points: 50, loginStreak: 1, lastLoginDate: new Date().toISOString() },
    { id: 'u3', name: 'Lim Kian Hock', fin: 'G8888888A', points: 5000, loginStreak: 10, lastLoginDate: new Date().toISOString() },
];

const INITIAL_VOUCHERS: Voucher[] = [
    { id: 'v1', title: '$1 Supermarket Voucher', cost: 1000, value: 1, description: 'Valid at all major supermarkets.' },
    { id: 'v2', title: '$3 MRT Top-up', cost: 2500, value: 3, description: 'Top up your travel card.' },
    { id: 'v3', title: '$5 remittance Fee Off', cost: 5000, value: 5, description: 'Discount on next remittance.' },
];

const INITIAL_MERCHANTS: Merchant[] = [
    { id: 'm1', name: 'Sheng Siong Supermarket' },
    { id: 'm2', name: '7-Eleven' },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
    // Initialize state from local storage or defaults
    // For simplicity in this demo, we'll just use state, but in a real app or robust demo we might use localStorage.
    // I will add basic persistence logic if needed, but for now in-memory is cleaner for "Refresh to reset" behavior unless persistence is requested.
    // The plan said "Local storage to persist data", so I'll add simple effect.

    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [users, setUsers] = useState<User[]>(INITIAL_USERS);
    const [vouchers] = useState<Voucher[]>(INITIAL_VOUCHERS);
    const [redemptions, setRedemptions] = useState<Redemption[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [merchants] = useState<Merchant[]>(INITIAL_MERCHANTS);

    // Load from local storage on mount
    useEffect(() => {
        const savedData = localStorage.getItem('mom_demo_data');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            setUsers(parsed.users || INITIAL_USERS);
            setRedemptions(parsed.redemptions || []);
            setTransactions(parsed.transactions || []);
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('mom_demo_data', JSON.stringify({ users, redemptions, transactions }));
    }, [users, redemptions, transactions]);

    const login = (fin: string) => {
        const user = users.find(u => u.fin === fin);
        if (user) {
            setCurrentUser(user);
            return true;
        }
        return false;
    };

    const logout = () => {
        setCurrentUser(null);
    };

    const addPoints = (amount: number, description: string) => {
        if (!currentUser) return;

        // 1. Update user points
        const updatedUsers = users.map(u =>
            u.id === currentUser.id ? { ...u, points: u.points + amount } : u
        );
        setUsers(updatedUsers);

        // 2. Add transaction
        const newTx: Transaction = {
            id: Math.random().toString(36).substr(2, 9),
            userId: currentUser.id,
            type: 'earn',
            amount,
            description,
            date: new Date().toISOString()
        };
        setTransactions(prev => [newTx, ...prev]);

        // Update current user ref
        setCurrentUser(updatedUsers.find(u => u.id === currentUser.id) || null);
    };

    const redeemVoucher = (voucherId: string) => {
        if (!currentUser) return;
        const voucher = vouchers.find(v => v.id === voucherId);
        if (!voucher) return;

        if (currentUser.points < voucher.cost) {
            alert("Not enough points!");
            return;
        }

        // Deduct points
        const updatedUsers = users.map(u =>
            u.id === currentUser.id ? { ...u, points: u.points - voucher.cost } : u
        );
        setUsers(updatedUsers);

        // Create redemption
        const newRedemption: Redemption = {
            id: Math.random().toString(36).substr(2, 9),
            userId: currentUser.id,
            voucherId: voucher.id,
            qrCode: `MOM-${currentUser.id}-${voucher.id}-${Math.random().toString(36).substr(2, 5)}`,
            status: 'active'
        };
        setRedemptions(prev => [...prev, newRedemption]);

        // Update current user ref
        setCurrentUser(updatedUsers.find(u => u.id === currentUser.id) || null);
    };

    const verifyRedemption = (qrCode: string, merchantId: string) => {
        const redemption = redemptions.find(r => r.qrCode === qrCode);

        if (!redemption) {
            return { success: false, message: 'Invalid QR Code' };
        }

        if (redemption.status === 'redeemed') {
            return { success: false, message: 'Voucher already used' };
        }

        // Mark as redeemed
        const updatedRedemptions = redemptions.map(r =>
            r.id === redemption.id
                ? { ...r, status: 'redeemed' as const, redeemedAt: new Date().toISOString(), merchantId }
                : r
        );
        setRedemptions(updatedRedemptions);

        return { success: true, message: 'Voucher verified successfully!' };
    };

    const resetDemo = () => {
        localStorage.removeItem('mom_demo_data');
        setUsers(INITIAL_USERS);
        setRedemptions([]);
        setTransactions([]);
        setCurrentUser(null);
        window.location.reload();
    };

    return (
        <AppContext.Provider value={{
            currentUser,
            users,
            vouchers,
            redemptions,
            transactions,
            merchants,
            login,
            logout,
            addPoints,
            redeemVoucher,
            verifyRedemption,
            resetDemo
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
