'use client';

import { Check, ChevronsUpDown, PlusCircle, Store as StoreIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { Store } from '@/types';

interface StoreSelectorProps {
  stores: Store[];
  currentStore: Store | null;
  onStoreChange: (store: Store) => void;
  onCreateStore: () => void;
}

export function StoreSelector({
  stores,
  currentStore,
  onStoreChange,
  onCreateStore,
}: StoreSelectorProps) {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[300px] justify-between"
        >
          <div className="flex items-center space-x-2">
            <StoreIcon className="h-4 w-4" />
            <span className="truncate">
              {currentStore?.name ?? 'Select a store...'}
            </span>
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[300px]" align="start">
        <DropdownMenuLabel>Your Stores</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {stores.length === 0 ? (
          <div className="p-4 text-center text-sm text-zinc-500">
            No stores yet
          </div>
        ) : (
          stores.map((store) => (
            <DropdownMenuItem
              key={store.id}
              onSelect={() => {
                onStoreChange(store);
                setOpen(false);
              }}
            >
              <Check
                className={cn(
                  'mr-2 h-4 w-4',
                  currentStore?.id === store.id ? 'opacity-100' : 'opacity-0'
                )}
              />
              <span className="flex-1 truncate">{store.name}</span>
            </DropdownMenuItem>
          ))
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            onCreateStore();
            setOpen(false);
          }}
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Store
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
