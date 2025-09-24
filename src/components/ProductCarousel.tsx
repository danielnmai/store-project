'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { products } from '@/data';
import { useCart } from '@/hooks/useCart';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { dispatch } = useCart();
  
  const bestSellers = products.filter(product => product.isBestSeller);
  const itemsPerPage = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerPage >= bestSellers.length ? 0 : prev + itemsPerPage
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev - itemsPerPage < 0 
        ? Math.max(0, bestSellers.length - itemsPerPage)
        : prev - itemsPerPage
    );
  };

  const visibleProducts = bestSellers.slice(currentIndex, currentIndex + itemsPerPage);

  const addToCart = (product: typeof products[0]) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex space-x-2">
          {Array.from({ length: Math.ceil(bestSellers.length / itemsPerPage) }).map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === Math.floor(currentIndex / itemsPerPage)
                  ? 'bg-primary'
                  : 'bg-muted'
              }`}
              onClick={() => setCurrentIndex(index * itemsPerPage)}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          disabled={currentIndex + itemsPerPage >= bestSellers.length}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProducts.map((product) => (
          <Card key={product.id} className="group hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="relative">
                <div className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.isBestSeller && (
                  <Badge className="absolute top-2 left-2">Best Seller</Badge>
                )}
              </div>
              
              <div className="space-y-2">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  <Link href={`/products/${product.id}`}>
                    {product.name}
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    ${product.price}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => addToCart(product)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
