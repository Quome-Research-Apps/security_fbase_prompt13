'use server';

import { visualizePortfolioAllocation } from '@/ai/flows/visualize-portfolio-allocation';
import type { Holding } from './types';

export async function generateAllocationChart(holdings: Holding[]) {
  try {
    const portfolioHoldings = holdings.map((h) => ({
      ticker: h.ticker,
      quantity: h.quantity,
      purchasePrice: h.purchasePrice,
      currentPrice: h.currentPrice || h.purchasePrice,
    }));

    if (portfolioHoldings.length === 0) {
      throw new Error('Cannot generate chart for an empty portfolio.');
    }

    const result = await visualizePortfolioAllocation({ portfolioHoldings });
    return result;
  } catch (error) {
    console.error('Error generating allocation chart:', error);
    throw new Error('Failed to generate AI allocation analysis.');
  }
}
