'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Holding } from '@/lib/types';

// Add Portfolio Dialog
const portfolioSchema = z.object({
  name: z.string().min(3, 'Portfolio name must be at least 3 characters.'),
});

interface AddPortfolioDialogProps {
  onAddPortfolio: (name: string) => Promise<void>;
}

export function AddPortfolioDialog({ onAddPortfolio }: AddPortfolioDialogProps) {
  const [open, setOpen] = useState(false);
  const form = useForm<z.infer<typeof portfolioSchema>>({
    resolver: zodResolver(portfolioSchema),
    defaultValues: { name: '' },
  });

  async function onSubmit(values: z.infer<typeof portfolioSchema>) {
    await onAddPortfolio(values.name);
    form.reset();
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Add Portfolio</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Create New Portfolio</DialogTitle>
              <DialogDescription>
                Give your new portfolio a name to get started.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Portfolio Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Retirement, Tech Stocks" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Creating...' : 'Create Portfolio'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// Add Holding Dialog
const holdingSchema = z.object({
  ticker: z.string().min(1).max(5).toUpperCase().trim(),
  quantity: z.coerce.number().positive('Quantity must be positive.'),
  purchasePrice: z.coerce.number().positive('Price must be positive.'),
});

interface AddHoldingDialogProps {
  onAddHolding: (data: Omit<Holding, 'id' | 'currentPrice'>) => Promise<void>;
  disabled?: boolean;
}

export function AddHoldingDialog({ onAddHolding, disabled }: AddHoldingDialogProps) {
  const [open, setOpen] = useState(false);
  const form = useForm<z.infer<typeof holdingSchema>>({
    resolver: zodResolver(holdingSchema),
    defaultValues: { ticker: '', quantity: undefined, purchasePrice: undefined },
  });

  async function onSubmit(values: z.infer<typeof holdingSchema>) {
    await onAddHolding(values);
    form.reset();
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="h-8 gap-1" disabled={disabled}>
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Add Holding</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Add New Holding</DialogTitle>
              <DialogDescription>Enter the details of your new investment.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <FormField
                control={form.control}
                name="ticker"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ticker Symbol</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AAPL" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantity</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 10" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="purchasePrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Average Purchase Price</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 150.75" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Adding...' : 'Add Holding'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}


// Add Transaction Dialog (simplified)
interface AddTransactionDialogProps {
  onAddTransaction: (data: any) => Promise<void>;
  disabled?: boolean;
}

export function AddTransactionDialog({ onAddTransaction, disabled }: AddTransactionDialogProps) {
    const [open, setOpen] = useState(false);
  
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button size="sm" variant="outline" className="h-8 gap-1" disabled={disabled}>
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Log Transaction</span>
          </Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
              <DialogTitle>Log Transaction</DialogTitle>
              <DialogDescription>Record a buy or sell transaction. (UI only)</DialogDescription>
            </DialogHeader>
            <div className="py-4 text-center text-sm text-muted-foreground">
                <p>Transaction logging form will be implemented here.</p>
            </div>
            <DialogFooter>
              <Button onClick={() => setOpen(false)}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
