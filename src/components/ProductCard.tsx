import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCartIcon } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

const ProductCard = ({ id, name, price, image, category }: ProductCardProps) => {
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      id,
      name,
      price,
      image,
      quantity: 1,
    });
  };

  return (
    <Card
      onClick={() => navigate(`/product/${id}`)}
      className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg border-border bg-card p-4"
    >
      <div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-4">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="space-y-2">
        <h3 className="text-base font-medium text-foreground line-clamp-2">{name}</h3>
        <p className="text-sm text-muted-foreground">{category}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">${price.toFixed(2)}</span>
          <Button
            onClick={handleAddToCart}
            size="icon"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            aria-label="Add to cart"
          >
            <ShoppingCartIcon className="w-4 h-4" strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
