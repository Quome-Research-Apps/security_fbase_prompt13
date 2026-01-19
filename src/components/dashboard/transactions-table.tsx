'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Transaction } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { format } from 'date-fns';

interface TransactionsTableProps {
  transactions: Transaction[];
}

export default function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Transaction History</CardTitle>
        <CardDescription>A log of all your buy and sell activities.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Ticker</TableHead>
                <TableHead className="text-right">Total Value</TableHead>
                <TableHead className="text-right hidden md:table-cell">Quantity</TableHead>
                <TableHead className="text-right hidden md:table-cell">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No transactions recorded yet.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="hidden sm:table-cell">
                      {format(new Date(tx.date), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={tx.type === 'buy' ? 'default' : 'destructive'}
                        className={cn(
                          tx.type === 'buy' ? 'bg-green-600/20 text-green-700' : 'bg-red-600/20 text-red-700',
                          'border-none capitalize'
                        )}
                      >
                        {tx.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{tx.ticker}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(tx.quantity * tx.price)}
                    </TableCell>
                    <TableCell className="text-right hidden md:table-cell">
                      {tx.quantity}
                    </TableCell>
                     <TableCell className="text-right hidden md:table-cell">
                      {formatCurrency(tx.price)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
