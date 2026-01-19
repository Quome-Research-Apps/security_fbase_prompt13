export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface Portfolio {
  id: string;
  name: string;
  createdAt: any; // Firestore timestamp
}

export interface Holding {
  id: string;
  ticker: string;
  quantity: number;
  purchasePrice: number;
  currentPrice?: number;
}

export interface Transaction {
  id: string;
  ticker: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  date: string; // ISO string
}
