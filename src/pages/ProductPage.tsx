import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MinusIcon, PlusIcon, ShoppingCartIcon } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';

const ProductPage = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const product = {
    id: id || '1',
    name: 'Classic Cotton T-Shirt',
    price: 29.99,
    description:
      'A comfortable and stylish cotton t-shirt perfect for everyday wear. Made from 100% organic cotton with a relaxed fit.',
    image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_2.png',
    category: 'Women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Navy'],
  };

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
  };

  return (
    <div className="min-h-screen pt-16 lg:pt-20">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="aspect-square relative overflow-hidden rounded-lg bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold text-foreground">${product.price.toFixed(2)}</p>
            </div>

            <Separator />

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Description</h2>
              <p className="text-base text-muted-foreground">{product.description}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Size</h2>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? 'default' : 'outline'}
                    onClick={() => setSelectedSize(size)}
                    className={
                      selectedSize === size
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90 font-normal'
                        : 'text-foreground border-border hover:bg-accent font-normal'
                    }
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Quantity</h2>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-foreground border-border hover:bg-accent"
                  aria-label="Decrease quantity"
                >
                  <MinusIcon className="w-4 h-4" strokeWidth={1.5} />
                </Button>
                <span className="text-lg font-medium text-foreground w-12 text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-foreground border-border hover:bg-accent"
                  aria-label="Increase quantity"
                >
                  <PlusIcon className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </div>
            </div>

            <Button
              onClick={handleAddToCart}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base py-6 font-normal"
            >
              <ShoppingCartIcon className="w-5 h-5 mr-2" strokeWidth={1.5} />
              Add to Cart
            </Button>

            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• Free shipping on orders over $50</p>
              <p>• 30-day return policy</p>
              <p>• Secure payment guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
