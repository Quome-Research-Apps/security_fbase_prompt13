'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '../icons/logo';
import { useAuth } from '@/hooks/use-auth';
import type { Portfolio, User } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface PageHeaderProps {
  portfolios: Portfolio[];
  selectedPortfolioId: string | null;
  onSelectPortfolio: (id: string) => void;
  user: User | null;
}

export default function PageHeader({
  portfolios,
  selectedPortfolioId,
  onSelectPortfolio,
  user,
}: PageHeaderProps) {
  const { signOut } = useAuth();
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

  return (
    <header className="sticky top-0 z-30 flex items-center h-16 gap-4 px-4 bg-card border-b shrink-0 md:px-6">
      <div className="flex items-center gap-2">
        <Logo className="w-8 h-8 text-primary" />
        <span className="text-lg font-semibold font-headline">Deep Dive Portfolio</span>
      </div>

      <div className="flex items-center w-full gap-4 ml-auto md:gap-2 lg:gap-4">
        <div className="ml-auto">
          {portfolios.length > 0 && selectedPortfolioId && (
            <Select onValueChange={onSelectPortfolio} value={selectedPortfolioId}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Portfolio" />
              </SelectTrigger>
              <SelectContent>
                {portfolios.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative w-8 h-8 rounded-full">
              <Avatar className="w-8 h-8">
                {user?.photoURL ? (
                  <AvatarImage src={user.photoURL} alt={user.displayName ?? ''} />
                ) : (
                  userAvatar && (
                    <AvatarImage
                      src={userAvatar.imageUrl}
                      alt={userAvatar.description}
                      data-ai-hint={userAvatar.imageHint}
                    />
                  )
                )}
                <AvatarFallback>
                  {user?.displayName
                    ? user.displayName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                    : 'U'}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{user?.displayName ?? 'My Account'}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut}>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
