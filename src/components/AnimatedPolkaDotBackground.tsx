'use client';

import React, { useEffect, useState, useCallback } from 'react';

interface Circle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  animationDelay: number;
  duration: number;
  color: string;
  gridRow: number;
  gridCol: number;
}

interface GridConfig {
  cols: number;
  rows: number;
  totalCircles: number;
  circleSize: number;
}

const AnimatedPolkaDotBackground: React.FC = () => {
  const [circles, setCircles] = useState<Circle[]>([]);
  const [mounted, setMounted] = useState(false);
  const [gridConfig, setGridConfig] = useState<GridConfig>({ cols: 8, rows: 12, totalCircles: 96, circleSize: 8 });

  const getDeviceGridConfig = useCallback((): GridConfig => {
    if (typeof window === 'undefined') {
      return { cols: 12, rows: 16, totalCircles: 192, circleSize: 12 };
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Mobile devices (up to 768px)
    if (width <= 768) {
      return {
        cols: 8,
        rows: Math.ceil(height / 120), // Wider spacing for bigger dots
        totalCircles: 8 * Math.ceil(height / 120),
        circleSize: 12 // Bigger dots for mobile
      };
    }
    // Tablet devices (769px to 1024px)
    else if (width <= 1024) {
      return {
        cols: 12,
        rows: Math.ceil(height / 100), // Good spacing for tablets
        totalCircles: 12 * Math.ceil(height / 100),
        circleSize: 16 // Bigger dots for tablet
      };
    }
    // Desktop/Laptop devices (1025px and above)
    else {
      return {
        cols: 16,
        rows: Math.ceil(height / 90), // Clean spacing like in the image
        totalCircles: 16 * Math.ceil(height / 90),
        circleSize: 18 // Much bigger dots for desktop
      };
    }
  }, []);

  const generateGridCircles = useCallback((config: GridConfig) => {
    const newCircles: Circle[] = [];
    const colors = ['#2563eb', '#000000', '#ffffff']; // Blue, black, white to match theme
    
    // Calculate spacing for perfect grid
    const horizontalSpacing = 100 / (config.cols + 1); // Percentage spacing
    const verticalSpacing = 100 / (config.rows + 1); // Percentage spacing

    let circleId = 0;

    for (let row = 1; row <= config.rows; row++) {
      for (let col = 1; col <= config.cols; col++) {
        if (circleId >= config.totalCircles) break;

        const x = col * horizontalSpacing;
        const y = row * verticalSpacing;

        newCircles.push({
          id: circleId,
          x: x,
          y: y,
          size: config.circleSize + Math.random() * 6, // Bigger size variation (up to +6px)
          opacity: Math.random() * 0.3 + 0.1, // Slightly more visible: 0.1 to 0.4
          animationDelay: Math.random() * 12, // Random animation delay up to 12s
          duration: Math.random() * 5 + 4, // Random duration between 4-9s
          color: colors[Math.floor(Math.random() * colors.length)],
          gridRow: row,
          gridCol: col
        });
        
        circleId++;
      }
    }
    
    return newCircles;
  }, []);

  const handleResize = useCallback(() => {
    const newConfig = getDeviceGridConfig();
    setGridConfig(newConfig);
    setCircles(generateGridCircles(newConfig));
  }, [getDeviceGridConfig, generateGridCircles]);

  useEffect(() => {
    setMounted(true);
    const initialConfig = getDeviceGridConfig();
    setGridConfig(initialConfig);
    setCircles(generateGridCircles(initialConfig));

    // Add resize listener
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [getDeviceGridConfig, generateGridCircles, handleResize]);

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <>
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100" />
        
        {/* Primary polka dot grid layer */}
        <div className="absolute inset-0">
          {circles.map((circle) => (
            <div
              key={circle.id}
              className="absolute rounded-full will-change-transform"
              style={{
                left: `${circle.x}%`,
                top: `${circle.y}%`,
                width: `${circle.size}px`,
                height: `${circle.size}px`,
                backgroundColor: circle.color,
                opacity: circle.opacity,
                transform: 'translate(-50%, -50%)',
                animation: `polkaDotPulse ${circle.duration}s ease-in-out infinite`,
                animationDelay: `${circle.animationDelay}s`,
                boxShadow: circle.color === '#ffffff' 
                  ? '0 0 4px rgba(0, 0, 0, 0.1)' 
                  : circle.color === '#2563eb'
                  ? '0 0 4px rgba(37, 99, 235, 0.2)'
                  : 'none'
              }}
            />
          ))}
        </div>
        
        {/* Secondary offset grid layer for more visual depth */}
        <div className="absolute inset-0">
          {circles.filter((_, index) => index % 2 === 0).map((circle) => {
            // Offset positions for secondary layer
            const offsetX = (circle.x + (100 / (gridConfig.cols + 1)) / 2) % 100;
            const offsetY = (circle.y + (100 / (gridConfig.rows + 1)) / 2) % 100;
            
            return (
              <div
                key={`offset-${circle.id}`}
                className="absolute rounded-full will-change-transform"
                style={{
                  left: `${offsetX}%`,
                  top: `${offsetY}%`,
                  width: `${circle.size * 0.8}px`,
                  height: `${circle.size * 0.8}px`,
                  backgroundColor: circle.color,
                  opacity: circle.opacity * 0.4,
                  transform: 'translate(-50%, -50%)',
                  animation: `polkaDotFade ${circle.duration + 2}s ease-in-out infinite`,
                  animationDelay: `${circle.animationDelay + 5}s`,
                  boxShadow: circle.color === '#ffffff' 
                    ? '0 0 6px rgba(0, 0, 0, 0.08)' 
                    : 'none'
                }}
              />
            );
          })}
        </div>
      </div>

      {/* CSS-in-JS for animations */}
      <style jsx global>{`
        @keyframes polkaDotPulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(0.7);
            opacity: 0.1;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0.5;
          }
        }
        
        @keyframes polkaDotFade {
          0%, 100% {
            transform: translate(-50%, -50%) scale(0.9);
            opacity: 0.05;
          }
          25% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0.2;
          }
          75% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 0.35;
          }
        }
        
        .will-change-transform {
          will-change: transform, opacity;
        }
      `}</style>
    </>
  );
};

export default AnimatedPolkaDotBackground;