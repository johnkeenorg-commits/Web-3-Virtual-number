export interface User {
  uid: string;
  email: string;
}

export interface VirtualCard {
  id: string;
  userId: string;
  lastFour: string;
  balanceGbp: number;
  balanceUsdt: number;
  status: 'active' | 'frozen';
}

export interface Transaction {
  id: string;
  userId: string;
  cardId: string;
  amount: number;
  currency: 'GBP' | 'USDT';
  merchant: string;
  timestamp: string;
  encryptedMetadata: string; // AES-256
}
