'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const router = useRouter();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(250, 242, 237, 0)', 'rgba(250, 242, 237, 0.9)']
  );
  
  const borderOpacity = useTransform(
    scrollY,
    [0, 100],
    ['rgba(59, 49, 44, 0)', 'rgba(59, 49, 44, 0.1)']
  );

  const logoOpacity = useTransform(
    scrollY,
    [0, 100],
    [0, 1]
  );

  const menuItems = [
    { label: 'About', href: '#about' },
    { label: 'Offerings', href: '/offerings' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleMenuClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1));
      if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      router.push(href);
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      style={{ backgroundColor, borderBottom: `1px solid`, borderColor: borderOpacity }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 backdrop-blur-sm"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <motion.div 
            style={{ opacity: logoOpacity }}
            className="w-auto h-8 sm:h-10"
          >
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Kai Then Zen Logo"
                width={120}
                height={40}
                className="h-full w-auto"
                priority
              />
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              item.href.startsWith('#') ? (
                <button
                  key={item.label}
                  onClick={() => handleMenuClick(item.href)}
                  className="text-primary/70 hover:text-primary transition-colors text-sm font-medium"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-primary/70 hover:text-primary transition-colors text-sm font-medium"
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-primary/5 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-primary transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-primary transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-primary transform transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleMenuClick(item.href)}
                className="block w-full text-left px-4 py-2 text-primary/70 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors text-sm font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;