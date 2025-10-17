import { ShieldIcon, RotateCcwIcon, TruckIcon, HeadphonesIcon } from 'lucide-react';

const TrustSection = () => {
  const features = [
    {
      icon: ShieldIcon,
      title: 'Secure Payment',
      description: 'Your payment information is always protected',
    },
    {
      icon: RotateCcwIcon,
      title: 'Easy Returns',
      description: '30-day return policy on all items',
    },
    {
      icon: TruckIcon,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $50',
    },
    {
      icon: HeadphonesIcon,
      title: 'Local Support',
      description: '24/7 customer service available',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-tertiary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <div className="mb-4 p-4 bg-background rounded-full">
                <feature.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
