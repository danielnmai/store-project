'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/useCart';
import { CartSheet } from '@/components/CartSheet';
import { ShoppingCart, Package } from 'lucide-react';

export function Navigation() {
  const { state } = useCart();
  const cartItemCount = state.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-xl font-bold text-primary">
                Supplement Store
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                  Home
                </Link>
                <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">
                  All Products
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  <Package className="h-4 w-4 mr-2" />
                  Admin Portal
                </Button>
              </Link>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const event = new CustomEvent('toggle-cart');
                  window.dispatchEvent(event);
                }}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
                {cartItemCount > 0 && (
                  <Badge variant="secondary" className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>
      <CartSheet />
    </>
  );
}
