'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';

const Navigation: React.FC = () => {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const navItems = [
    { href: '/', label: 'Strategen' },
    { href: '/our-process', label: 'Our Process' },
    { href: '/services', label: 'Expertise' },
    { href: '/our-work', label: 'Case Studies' },
    { href: '/research', label: 'Insights' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  const getItemScale = (index: number) => {
    if (hoveredIndex === null) return 1;
    const distance = Math.abs(hoveredIndex - index);
    if (distance === 0) return 1.5; // Main hovered item
    if (distance === 1) return 1.25; // Adjacent items
    if (distance === 2) return 1.1; // Items 2 positions away
    return 1; // All other items
  };

  const getItemTranslateY = (index: number) => {
    if (hoveredIndex === null) return 0;
    const distance = Math.abs(hoveredIndex - index);
    if (distance === 0) return -10; // Main hovered item lifts more
    if (distance === 1) return -5; // Adjacent items lift slightly
    if (distance === 2) return -2; // Items 2 positions away lift a bit
    return 0; // All other items stay in place
  };

  const getItemSpacing = (index: number) => {
    if (hoveredIndex === null) return 0;
    const distance = Math.abs(hoveredIndex - index);
    if (distance === 0) return 8; // Main hovered item gets more space
    if (distance === 1) return 4; // Adjacent items get some space
    return 0; // All other items normal spacing
  };

  return (
    <>
      {/* Desktop and Tablet Navigation */}
      <nav className="hidden md:block fixed top-8 left-1/2 transform -translate-x-1/2 z-50 px-4">
        <div 
          className="px-8 py-8"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="flex items-center justify-center space-x-6">
            {navItems.map((item, index) => (
              <div
                key={item.href}
                className="flex-shrink-0"
                style={{
                  marginLeft: index > 0 ? `${getItemSpacing(index - 1)}px` : '0px',
                  marginRight: `${getItemSpacing(index)}px`,
                }}
              >
                <Link
                  href={item.href}
                  className={`relative px-4 py-3 lg:px-5 lg:py-3 font-bold text-xs lg:text-sm uppercase tracking-wide border-4 border-black transition-all duration-300 ease-out whitespace-nowrap ${
                    pathname === item.href
                      ? 'bg-blue-600 text-white shadow-[4px_4px_0px_0px_#000]'
                      : 'bg-white text-black hover:bg-blue-600 hover:text-white hover:shadow-[6px_6px_0px_0px_#000]'
                  }`}
                  style={{
                    transform: `scale(${getItemScale(index)}) translateY(${getItemTranslateY(index)}px)`,
                    zIndex: hoveredIndex === index ? 10 : 1,
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                >
                  <span className="relative z-10">{item.label}</span>
                  {pathname === item.href && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-600 border-2 border-black" />
                  )}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-4 w-full max-w-xs">
        <div className="px-3 py-5 w-full">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-2 py-2 font-bold text-xs uppercase tracking-wide border-4 border-black transition-all duration-300 ease-out text-center whitespace-nowrap ${
                  pathname === item.href
                    ? 'bg-blue-600 text-white shadow-[3px_3px_0px_0px_#000]'
                    : 'bg-white text-black hover:bg-blue-600 hover:text-white hover:shadow-[4px_4px_0px_0px_#000]'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {pathname === item.href && (
                  <div className="absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-600 border border-black" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;