'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateAllocationChart } from '@/lib/actions';
import { Holding } from '@/lib/types';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal } from 'lucide-react';

interface AllocationChartProps {
  holdings: Holding[];
}

export default function AllocationChart({ holdings }: AllocationChartProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<{ chartDataUri: string; diversificationAnalysis: string } | null>(null);

  const handleGenerateChart = async () => {
    setLoading(true);
    setError(null);
    setChartData(null);
    try {
      const result = await generateAllocationChart(holdings);
      if (result.chartDataUri) {
        setChartData(result);
      } else {
        throw new Error('Failed to generate chart data.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Portfolio Allocation</CardTitle>
        <CardDescription>AI-generated analysis of your portfolio's diversification.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-4 min-h-[300px]">
        {loading && (
          <div className="flex flex-col items-center gap-2">
            <svg
              className="w-8 h-8 animate-spin text-primary"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <p className="text-sm text-muted-foreground">Generating analysis...</p>
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {chartData && (
          <div className="space-y-4 text-center">
            <Image
              src={chartData.chartDataUri}
              alt="Portfolio Allocation Chart"
              width={300}
              height={300}
              className="mx-auto rounded-lg"
              unoptimized
            />
            <p className="text-sm text-muted-foreground italic">{chartData.diversificationAnalysis}</p>
          </div>
        )}
        {!loading && !chartData && (
          <Button onClick={handleGenerateChart} disabled={loading || holdings.length === 0}>
            {holdings.length === 0 ? 'Add holdings to generate chart' : 'Generate Allocation Report'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
