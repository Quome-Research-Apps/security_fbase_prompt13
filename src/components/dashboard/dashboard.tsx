'use client';

import { useEffect, useState, useMemo } from 'react';
import { useAuth } from '@/hooks/use-auth';
import {
  getHoldings,
  getPortfolios,
  getTransactions,
  addPortfolio,
  addHolding,
  addTransaction,
} from '@/lib/firebase/firestore';
import { Holding, Portfolio, Transaction } from '@/lib/types';
import PageHeader from './page-header';
import PortfolioStats from './portfolio-stats';
import HoldingsTable from './holdings-table';
import AllocationChart from './allocation-chart';
import TransactionsTable from './transactions-table';
import { fetchCurrentPrices } from '@/lib/data';
import { AddHoldingDialog, AddPortfolioDialog, AddTransactionDialog } from './portfolio-dialogs';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [selectedPortfolioId, setSelectedPortfolioId] = useState<string | null>(null);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = getPortfolios(user.uid, (newPortfolios) => {
      setPortfolios(newPortfolios);
      if (!selectedPortfolioId && newPortfolios.length > 0) {
        setSelectedPortfolioId(newPortfolios[0].id);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user, selectedPortfolioId]);

  useEffect(() => {
    if (!user || !selectedPortfolioId) {
      setHoldings([]);
      setTransactions([]);
      return;
    }

    const unsubscribeHoldings = getHoldings(user.uid, selectedPortfolioId, async (newHoldings) => {
      const holdingsWithPrices = await fetchCurrentPrices(newHoldings);
      setHoldings(holdingsWithPrices);
    });

    const unsubscribeTransactions = getTransactions(user.uid, selectedPortfolioId, setTransactions);

    return () => {
      unsubscribeHoldings();
      unsubscribeTransactions();
    };
  }, [user, selectedPortfolioId]);

  const handleAddPortfolio = async (name: string) => {
    if (!user) return;
    try {
      const newPortfolioId = await addPortfolio(user.uid, name);
      setSelectedPortfolioId(newPortfolioId);
      toast({ title: 'Success', description: 'Portfolio created successfully.' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to create portfolio.' });
    }
  };

  const handleAddHolding = async (data: Omit<Holding, 'id' | 'currentPrice'>) => {
    if (!user || !selectedPortfolioId) return;
    try {
      await addHolding(user.uid, selectedPortfolioId, data);
      await addTransaction(user.uid, selectedPortfolioId, {
        ticker: data.ticker,
        type: 'buy',
        quantity: data.quantity,
        price: data.purchasePrice,
        date: new Date().toISOString(),
      });
      toast({ title: 'Success', description: 'Holding added successfully.' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to add holding.' });
    }
  };

  const selectedPortfolio = useMemo(() => {
    return portfolios.find((p) => p.id === selectedPortfolioId);
  }, [portfolios, selectedPortfolioId]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <PageHeader
        portfolios={portfolios}
        selectedPortfolioId={selectedPortfolioId}
        onSelectPortfolio={setSelectedPortfolioId}
        user={user}
      />
      <main className="flex-1 p-4 space-y-6 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold font-headline">
            {selectedPortfolio?.name || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-2">
            <AddPortfolioDialog onAddPortfolio={handleAddPortfolio} />
            <AddHoldingDialog onAddHolding={handleAddHolding} disabled={!selectedPortfolioId} />
            {/* <AddTransactionDialog onAddTransaction={() => {}} disabled={!selectedPortfolioId || holdings.length === 0}/> */}
          </div>
        </div>

        <PortfolioStats holdings={holdings} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-4">
            <HoldingsTable holdings={holdings} />
          </div>
          <div className="lg:col-span-3">
            <AllocationChart holdings={holdings} />
          </div>
        </div>
        <div>
          <TransactionsTable transactions={transactions} />
        </div>
      </main>
    </div>
  );
}
