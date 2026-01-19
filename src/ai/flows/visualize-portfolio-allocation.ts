'use server';
/**
 * @fileOverview Portfolio allocation visualization flow.
 *
 * - visualizePortfolioAllocation - A function that generates a portfolio allocation chart and diversification analysis.
 * - VisualizePortfolioAllocationInput - The input type for the visualizePortfolioAllocation function.
 * - VisualizePortfolioAllocationOutput - The return type for the visualizePortfolioAllocation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VisualizePortfolioAllocationInputSchema = z.object({
  portfolioHoldings: z.array(
    z.object({
      ticker: z.string().describe('Stock ticker symbol'),
      quantity: z.number().describe('Number of shares held'),
      purchasePrice: z.number().describe('Average purchase price per share'),
      currentPrice: z.number().describe('Current price per share'),
    })
  ).describe('Array of portfolio holdings with ticker, quantity, purchase price and current price.'),
});
export type VisualizePortfolioAllocationInput = z.infer<typeof VisualizePortfolioAllocationInputSchema>;

const VisualizePortfolioAllocationOutputSchema = z.object({
  chartDataUri: z.string().describe('Data URI for the portfolio allocation donut chart image.'),
  diversificationAnalysis: z.string().describe('Analysis of portfolio diversification based on holdings.'),
});
export type VisualizePortfolioAllocationOutput = z.infer<typeof VisualizePortfolioAllocationOutputSchema>;

export async function visualizePortfolioAllocation(
  input: VisualizePortfolioAllocationInput
): Promise<VisualizePortfolioAllocationOutput> {
  return visualizePortfolioAllocationFlow(input);
}

const visualizePortfolioAllocationPrompt = ai.definePrompt({
  name: 'visualizePortfolioAllocationPrompt',
  input: {schema: VisualizePortfolioAllocationInputSchema},
  output: {schema: VisualizePortfolioAllocationOutputSchema},
  prompt: `Given the following portfolio holdings, generate a donut chart visualizing the portfolio allocation and provide a brief analysis of the portfolio's diversification.

Portfolio Holdings:
{{#each portfolioHoldings}}
- Ticker: {{ticker}}, Quantity: {{quantity}}, Purchase Price: {{purchasePrice}}, Current Price: {{currentPrice}}
{{/each}}

Chart Data URI: {{media url=chartDataUri}}
Diversification Analysis: {{{diversificationAnalysis}}}`,
});

const visualizePortfolioAllocationFlow = ai.defineFlow(
  {
    name: 'visualizePortfolioAllocationFlow',
    inputSchema: VisualizePortfolioAllocationInputSchema,
    outputSchema: VisualizePortfolioAllocationOutputSchema,
  },
  async input => {
    // Calculate the total portfolio value for allocation calculation
    const totalPortfolioValue = input.portfolioHoldings.reduce((sum, holding) => {
      return sum + (holding.quantity * holding.currentPrice);
    }, 0);

    // Generate chart data and diversification analysis using the LLM.
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Create a visually appealing donut chart representing the portfolio allocation based on the following holdings.  Each slice of the chart should represent a ticker and the size should correlate with the value of the holding as a percentage of the total portfolio value:

${input.portfolioHoldings
        .map(
          holding =>
            `${holding.ticker}: ${
              ((holding.quantity * holding.currentPrice) / totalPortfolioValue) * 100
            }%`
        )
        .join('\n')}

Also, provide a short diversification analysis (1-2 sentences) explaining if the portfolio is well-diversified or concentrated, and any potential risks based on the holdings.`, // Ensure prompt is a single string
    });

    const diversificationAnalysisResult = await ai.generate({
      prompt: `Based on these portfolio holdings: ${input.portfolioHoldings
        .map(
          holding =>
            `${holding.ticker}: ${
              ((holding.quantity * holding.currentPrice) / totalPortfolioValue) * 100
            }%`
        )
        .join('\n')}

Provide a short diversification analysis (1-2 sentences) explaining if the portfolio is well-diversified or concentrated, and any potential risks based on the holdings.`, // Ensure prompt is a single string
    });

    return {
      chartDataUri: media.url,
      diversificationAnalysis: diversificationAnalysisResult.text
    };
  }
);
