import { useEffect, useState } from 'react';
import { useFilterStore } from '@/stores/filterStore';
import FilterPanel from '@/components/FilterPanel';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { SlidersHorizontalIcon } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

interface CategoryPageProps {
  category: string;
}

const CategoryPage = ({ category }: CategoryPageProps) => {
  const [visibleProducts, setVisibleProducts] = useState(12);
  const filters = useFilterStore((state) => state.filters);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);

  const allProducts = [
    {
      id: '1',
      name: 'Classic Cotton T-Shirt',
      price: 29.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_2.png',
      category: 'Women',
    },
    {
      id: '2',
      name: 'Denim Jacket',
      price: 89.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_3.png',
      category: 'Men',
    },
    {
      id: '3',
      name: 'Kids Hoodie',
      price: 39.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_4.png',
      category: 'Kids',
    },
    {
      id: '4',
      name: 'Summer Dress',
      price: 59.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_2.png',
      category: 'Women',
    },
    {
      id: '5',
      name: 'Casual Shirt',
      price: 49.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_3.png',
      category: 'Men',
    },
    {
      id: '6',
      name: 'Kids Jeans',
      price: 34.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_4.png',
      category: 'Kids',
    },
    {
      id: '7',
      name: 'Leather Bag',
      price: 129.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_1.png',
      category: 'Accessories',
    },
    {
      id: '8',
      name: 'Wool Sweater',
      price: 79.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_2.png',
      category: 'Women',
    },
    {
      id: '9',
      name: 'Sports Jacket',
      price: 99.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_3.png',
      category: 'Men',
    },
    {
      id: '10',
      name: 'Kids Sneakers',
      price: 44.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_4.png',
      category: 'Kids',
    },
    {
      id: '11',
      name: 'Silk Scarf',
      price: 39.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_1.png',
      category: 'Accessories',
    },
    {
      id: '12',
      name: 'Evening Gown',
      price: 149.99,
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_2.png',
      category: 'Women',
    },
  ];

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory =
      category === 'sale' ||
      product.category.toLowerCase() === category.toLowerCase();
    const matchesPrice =
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
    return matchesCategory && matchesPrice;
  });

  const displayedProducts = filteredProducts.slice(0, visibleProducts);

  const loadMore = () => {
    setVisibleProducts((prev) => prev + 12);
  };

  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="min-h-screen pt-16 lg:pt-20">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{categoryTitle}</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filter Panel */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <FilterPanel />
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full text-foreground border-border hover:bg-accent"
                >
                  <SlidersHorizontalIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 bg-background">
                <SheetHeader>
                  <SheetTitle className="text-foreground">Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterPanel />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            {displayedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found matching your filters.</p>
              </div>
            )}

            {displayedProducts.length < filteredProducts.length && (
              <div className="text-center mt-12">
                <Button
                  onClick={loadMore}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-normal"
                >
                  Load More
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
