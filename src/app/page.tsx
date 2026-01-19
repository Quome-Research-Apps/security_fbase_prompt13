'use client';

import { useAuth } from '@/hooks/use-auth';
import Login from '@/components/auth/login';
import Dashboard from '@/components/dashboard/dashboard';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex flex-col h-screen">
        <header className="flex items-center h-16 px-4 border-b shrink-0 md:px-6">
          <Skeleton className="h-8 w-48" />
          <div className="flex items-center w-full gap-4 ml-auto md:gap-2 lg:gap-4">
            <Skeleton className="h-8 w-40 ml-auto" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </header>
        <main className="flex-1 p-4 space-y-4 md:p-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <Skeleton className="h-96" />
            </div>
            <div className="col-span-3">
              <Skeleton className="h-96" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return <main className="min-h-screen bg-background">{user ? <Dashboard /> : <Login />}</main>;
}
