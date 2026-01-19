import type { Holding } from './types';

// Simulates fetching current prices from an API
export async function fetchCurrentPrices(holdings: Omit<Holding, 'currentPrice'>[]): Promise<Holding[]> {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      const holdingsWithPrices = holdings.map((holding) => {
        // Add some random variation to the purchase price to simulate market movement
        const priceJitter = (Math.random() - 0.5) * holding.purchasePrice * 0.2;
        const currentPrice = holding.purchasePrice + priceJitter;
        return {
          ...holding,
          currentPrice: parseFloat(currentPrice.toFixed(2)),
        };
      });
      resolve(holdingsWithPrices);
    }, 200);
  });
}
