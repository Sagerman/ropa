import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';

const CategoryShowcase = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: 'Women',
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_2.png',
      path: '/women',
      alt: 'ropa mujer',
    },
    {
      name: 'Men',
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_3.png',
      path: '/men',
      alt: 'ropa hombre',
    },
    {
      name: 'Kids',
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_4.png',
      path: '/kids',
      alt: 'ropa niños',
    },
    {
      name: 'Accessories',
      image: 'https://c.animaapp.com/mguacdkoTrYMrY/img/ai_1.png',
      path: '/accessories',
      alt: 'ropa variada',
    },
  ];

  return (
    <section id="categories" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((category) => (
            <Card
              key={category.name}
              onClick={() => navigate(category.path)}
              className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 border-border bg-card"
            >
              <div className="aspect-[3/4] relative">
                <img
                  src={category.image}
                  alt={category.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-background">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
