export type User = {
    id: string;
    name: string;
    fin: string; // Foreign Identification Number
    points: number;
    loginStreak: number;
    lastLoginDate: string;
};

export type Voucher = {
    id: string;
    title: string;
    cost: number; // Points needed
    value: number; // Dollar value
    description: string;
};

export type Redemption = {
    id: string;
    userId: string;
    voucherId: string;
    qrCode: string; // Unique string for QR
    status: 'active' | 'redeemed';
    redeemedAt?: string;
    merchantId?: string;
};

export type Transaction = {
    id: string;
    userId: string;
    type: 'earn' | 'redeem';
    amount: number;
    description: string;
    date: string;
};

export type Merchant = {
    id: string;
    name: string;
};
