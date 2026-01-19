import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  doc,
  orderBy,
  Unsubscribe,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './client';
import { Holding, Portfolio, Transaction } from '../types';

// Get user's portfolios in real-time
export function getPortfolios(
  userId: string,
  callback: (portfolios: Portfolio[]) => void
): Unsubscribe {
  const portfoliosCol = collection(db, 'users', userId, 'portfolios');
  const q = query(portfoliosCol, orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const portfolios = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Portfolio[];
    callback(portfolios);
  });
}

// Get holdings for a specific portfolio in real-time
export function getHoldings(
  userId: string,
  portfolioId: string,
  callback: (holdings: Holding[]) => void
): Unsubscribe {
  const holdingsCol = collection(db, 'users', userId, 'portfolios', portfolioId, 'holdings');
  return onSnapshot(holdingsCol, (snapshot) => {
    const holdings = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Holding[];
    callback(holdings);
  });
}

// Get transactions for a specific portfolio in real-time
export function getTransactions(
  userId: string,
  portfolioId: string,
  callback: (transactions: Transaction[]) => void
): Unsubscribe {
  const transactionsCol = collection(db, 'users', userId, 'portfolios', portfolioId, 'transactions');
  const q = query(transactionsCol, orderBy('date', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const transactions = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Transaction[];
    callback(transactions);
  });
}

// Add a new portfolio
export async function addPortfolio(userId: string, name: string): Promise<string> {
  const portfoliosCol = collection(db, 'users', userId, 'portfolios');
  const docRef = await addDoc(portfoliosCol, {
    name,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

// Add a new holding
export async function addHolding(
  userId: string,
  portfolioId: string,
  holdingData: Omit<Holding, 'id' | 'currentPrice'>
) {
  const holdingsCol = collection(db, 'users', userId, 'portfolios', portfolioId, 'holdings');
  await addDoc(holdingsCol, holdingData);
}

// Add a new transaction
export async function addTransaction(
  userId: string,
  portfolioId: string,
  transactionData: Omit<Transaction, 'id'>
) {
    const transactionsCol = collection(db, 'users', userId, 'portfolios', portfolioId, 'transactions');
    await addDoc(transactionsCol, transactionData);
}
