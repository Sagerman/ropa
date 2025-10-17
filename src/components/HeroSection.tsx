import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imageRef.current && contentRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' }
      );

      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden mt-16 lg:mt-20">
      <div
        ref={imageRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://c.animaapp.com/mguacdkoTrYMrY/img/ai_1.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/40" />
      </div>

      <div ref={contentRef} className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
          Encuentra tu estilo en un solo lugar
        </h1>
        <p className="text-lg md:text-xl text-foreground mb-8 max-w-2xl mx-auto">
          Descubre nuestra colección de ropa para toda la familia. Calidad, variedad y estilo en cada prenda.
        </p>
        <Button
          onClick={() => {
            const categorySection = document.getElementById('categories');
            if (categorySection) {
              categorySection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 font-normal"
        >
          Explorar colección
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
