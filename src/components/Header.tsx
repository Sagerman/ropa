import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SearchIcon, ShoppingCartIcon, UserIcon, MenuIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { useCartStore } from '@/stores/cartStore';
import { useUIStore } from '@/stores/uiStore';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const cartItemCount = useCartStore((state) => state.items.length);
  const toggleCart = useUIStore((state) => state.toggleCart);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Women', path: '/women' },
    { name: 'Men', path: '/men' },
    { name: 'Kids', path: '/kids' },
    { name: 'Accessories', path: '/accessories' },
    { name: 'Sale', path: '/sale' },
  ];

  const isActiveLink = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-background transition-shadow duration-200 ${
        isScrolled ? 'shadow-md' : 'border-b border-border'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-foreground font-sans">StyleHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-normal text-foreground hover:text-primary transition-colors duration-200 cursor-pointer ${
                  isActiveLink(link.path) ? 'text-primary font-medium' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {isSearchOpen ? (
              <div className="flex items-center space-x-2">
                <Input
                  type="search"
                  placeholder="SearchIcon products..."
                  className="w-64 bg-background text-foreground border-border"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(false)}
                  className="text-foreground hover:text-primary hover:bg-accent"
                  aria-label="Close search"
                >
                  <XIcon className="w-5 h-5" strokeWidth={1.5} />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                className="text-foreground hover:text-primary hover:bg-accent"
                aria-label="Open search"
              >
                <SearchIcon className="w-5 h-5" strokeWidth={1.5} />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-primary hover:bg-accent"
              aria-label="UserIcon account"
            >
              <UserIcon className="w-5 h-5" strokeWidth={1.5} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCart}
              className="relative text-foreground hover:text-primary hover:bg-accent"
              aria-label={`Shopping cart with ${cartItemCount} items`}
            >
              <ShoppingCartIcon className="w-5 h-5" strokeWidth={1.5} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Button>
          </div>

          {/* Mobile MenuIcon Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCart}
              className="relative text-foreground hover:text-primary hover:bg-accent"
              aria-label={`Shopping cart with ${cartItemCount} items`}
            >
              <ShoppingCartIcon className="w-5 h-5" strokeWidth={1.5} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground hover:text-primary hover:bg-accent"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <XIcon className="w-6 h-6" strokeWidth={1.5} />
              ) : (
                <MenuIcon className="w-6 h-6" strokeWidth={1.5} />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile MenuIcon */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 bg-background border-t border-border">
            <div className="flex flex-col space-y-4">
              <div className="px-4">
                <Input
                  type="search"
                  placeholder="SearchIcon products..."
                  className="w-full bg-background text-foreground border-border"
                />
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2 text-base font-normal text-foreground hover:text-primary hover:bg-accent transition-colors duration-200 cursor-pointer ${
                    isActiveLink(link.path) ? 'text-primary font-medium bg-accent' : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="px-4 pt-2 border-t border-border">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground hover:text-primary hover:bg-accent"
                  aria-label="UserIcon account"
                >
                  <UserIcon className="w-5 h-5 mr-2" strokeWidth={1.5} />
                  Account
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
