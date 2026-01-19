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
import { Holding } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

interface HoldingsTableProps {
  holdings: Holding[];
}

export default function HoldingsTable({ holdings }: HoldingsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Your Holdings</CardTitle>
        <CardDescription>A detailed view of your current investments.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticker</TableHead>
                <TableHead className="text-right">Market Value</TableHead>
                <TableHead className="text-right">Total P/L</TableHead>
                <TableHead className="text-right hidden sm:table-cell">Avg. Price</TableHead>
                <TableHead className="text-right hidden md:table-cell">Quantity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {holdings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No holdings yet. Add one to get started.
                  </TableCell>
                </TableRow>
              ) : (
                holdings.map((holding) => {
                  const marketValue = holding.quantity * (holding.currentPrice || 0);
                  const costBasis = holding.quantity * holding.purchasePrice;
                  const totalPL = marketValue - costBasis;
                  const totalPLPercent = costBasis > 0 ? (totalPL / costBasis) * 100 : 0;

                  return (
                    <TableRow key={holding.id}>
                      <TableCell className="font-medium">
                        <Badge variant="secondary" className='mr-2'>{holding.ticker}</Badge>
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(marketValue)}</TableCell>
                      <TableCell
                        className={cn(
                          'text-right',
                          totalPL > 0 && 'text-positive',
                          totalPL < 0 && 'text-negative'
                        )}
                      >
                        {formatCurrency(totalPL)} ({totalPLPercent.toFixed(2)}%)
                      </TableCell>
                      <TableCell className="text-right hidden sm:table-cell">
                        {formatCurrency(holding.purchasePrice)}
                      </TableCell>
                      <TableCell className="text-right hidden md:table-cell">
                        {holding.quantity}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
