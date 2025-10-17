import { useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import CategoryShowcase from '@/components/CategoryShowcase';
import TrustSection from '@/components/TrustSection';
import NewsletterSection from '@/components/NewsletterSection';

const HomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <HeroSection />
      <CategoryShowcase />
      <TrustSection />
      <NewsletterSection />
    </div>
  );
};

export default HomePage;
