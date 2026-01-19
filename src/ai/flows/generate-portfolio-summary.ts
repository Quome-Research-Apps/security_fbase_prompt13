'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summarized report of a user's investment portfolio.
 *
 * - generatePortfolioSummary - A function that generates a portfolio summary.
 * - PortfolioSummaryInput - The input type for the generatePortfolioSummary function.
 * - PortfolioSummaryOutput - The return type for the generatePortfolioSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PortfolioSummaryInputSchema = z.object({
  portfolioName: z.string().describe('The name of the portfolio.'),
  holdings: z.array(
    z.object({
      ticker: z.string().describe('The ticker symbol of the stock.'),
      quantity: z.number().describe('The number of shares held.'),
      purchasePrice: z.number().describe('The average purchase price of the shares.'),
      currentPrice: z.number().describe('The current market price of the stock.'),
    })
  ).describe('A list of the user\u2019s current holdings in the portfolio.'),
  userId: z.string().describe('The ID of the user requesting the summary.'),
});
export type PortfolioSummaryInput = z.infer<typeof PortfolioSummaryInputSchema>;

const PortfolioSummaryOutputSchema = z.object({
  summary: z.string().describe('A summarized report of the portfolio\u2019s current holdings, performance, and key statistics.'),
});
export type PortfolioSummaryOutput = z.infer<typeof PortfolioSummaryOutputSchema>;

export async function generatePortfolioSummary(input: PortfolioSummaryInput): Promise<PortfolioSummaryOutput> {
  return generatePortfolioSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'portfolioSummaryPrompt',
  input: {schema: PortfolioSummaryInputSchema},
  output: {schema: PortfolioSummaryOutputSchema},
  prompt: `You are an AI assistant that generates a summary of a user's investment portfolio.

You will receive information about the user's portfolio, including the portfolio name, a list of holdings, and the user ID.  Each holding includes the ticker symbol, quantity, purchase price, and current price.

Your task is to generate a concise and informative summary of the portfolio's current holdings, performance, and key statistics.  The summary should be easily understandable by the user and highlight key aspects of their investment status.

Portfolio Name: {{{portfolioName}}}
Holdings:
{{#each holdings}}
  - Ticker: {{{ticker}}}, Quantity: {{{quantity}}}, Purchase Price: {{{purchasePrice}}}, Current Price: {{{currentPrice}}}
{{/each}}
User ID: {{{userId}}}

Summary:`,
});

const generatePortfolioSummaryFlow = ai.defineFlow(
  {
    name: 'generatePortfolioSummaryFlow',
    inputSchema: PortfolioSummaryInputSchema,
    outputSchema: PortfolioSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
