'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Holding } from '@/lib/types';
import { formatCurrency, cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, Minus, DollarSign, BarChart } from 'lucide-react';

interface PortfolioStatsProps {
  holdings: Holding[];
}

export default function PortfolioStats({ holdings }: PortfolioStatsProps) {
  const { totalValue, totalCostBasis, totalPL, totalPLPercent } = holdings.reduce(
    (acc, holding) => {
      const marketValue = holding.quantity * (holding.currentPrice || 0);
      const costBasis = holding.quantity * holding.purchasePrice;
      acc.totalValue += marketValue;
      acc.totalCostBasis += costBasis;
      return acc;
    },
    { totalValue: 0, totalCostBasis: 0, totalPL: 0, totalPLPercent: 0 }
  );

  const finalTotalPL = totalValue - totalCostBasis;
  const finalTotalPLPercent = totalCostBasis > 0 ? (finalTotalPL / totalCostBasis) * 100 : 0;
  
  // Mock day's gain/loss
  const dayPL = totalValue * (Math.random() - 0.5) / 50;
  const dayPLPercent = totalValue > 0 ? (dayPL / (totalValue - dayPL)) * 100 : 0;

  const stats = [
    {
      title: 'Portfolio Value',
      value: formatCurrency(totalValue),
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Day's Gain/Loss",
      value: formatCurrency(dayPL),
      subValue: `${dayPLPercent.toFixed(2)}%`,
      icon:
        dayPL > 0 ? (
          <ArrowUp className="h-4 w-4 text-positive" />
        ) : (
          <ArrowDown className="h-4 w-4 text-negative" />
        ),
      valueColor: dayPL > 0 ? 'text-positive' : 'text-negative',
    },
    {
      title: 'Total Profit/Loss',
      value: formatCurrency(finalTotalPL),
      subValue: `${finalTotalPLPercent.toFixed(2)}%`,
      icon:
        finalTotalPL > 0 ? (
          <ArrowUp className="h-4 w-4 text-positive" />
        ) : (
          <ArrowDown className="h-4 w-4 text-negative" />
        ),
      valueColor: finalTotalPL > 0 ? 'text-positive' : 'text-negative',
    },
    {
      title: 'Total Cost Basis',
      value: formatCurrency(totalCostBasis),
      icon: <BarChart className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className={cn("text-2xl font-bold", stat.valueColor)}>{stat.value}</div>
            {stat.subValue && (
              <p className={cn("text-xs", stat.valueColor)}>{stat.subValue}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
