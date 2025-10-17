import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, TwitterIcon } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'About Us',
      links: [
        { name: 'Our Story', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Sustainability', href: '#' },
        { name: 'Press', href: '#' },
      ],
    },
    {
      title: 'Customer Service',
      links: [
        { name: 'Contact Us', href: '#' },
        { name: 'Shipping Info', href: '#' },
        { name: 'Returns', href: '#' },
        { name: 'Size Guide', href: '#' },
      ],
    },
    {
      title: 'Policies',
      links: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Cookie Policy', href: '#' },
        { name: 'Accessibility', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-gradient-2 text-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-4 text-foreground">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-base font-normal text-foreground hover:text-primary transition-colors duration-200 cursor-pointer"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors duration-200 cursor-pointer"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-6 h-6" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors duration-200 cursor-pointer"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-6 h-6" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors duration-200 cursor-pointer"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-6 h-6" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-sm text-foreground">
            © {new Date().getFullYear()} StyleHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
