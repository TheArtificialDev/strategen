'use client';

import Link from 'next/link';
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t-4 border-white relative z-10">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-black text-white mb-4">STRATEGEN</h3>
            <p className="text-gray-300 font-medium mb-4">
              Strategic excellence through innovative thinking and exceptional execution.
            </p>
            <div className="text-gray-300 font-medium">
              <p>📧 abhishek@strategen.in</p>
              <p>📞 +91 6362616467</p>
              <p>🌐 strategen.in</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-black text-white mb-4 uppercase">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Strategic Planning</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Market Analysis</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Implementation</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Growth Strategy</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-black text-white mb-4 uppercase">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link href="/our-work" className="hover:text-blue-400 transition-colors">Our Work</Link></li>
              <li><Link href="/research" className="hover:text-blue-400 transition-colors">Research</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-black text-white mb-4 uppercase">Legal</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/privacy-policy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-blue-400 transition-colors">Cookie Policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-blue-400 transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-4 border-white pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 font-bold mb-4 md:mb-0">
              © 2025 STRATEGEN. ALL RIGHTS RESERVED.
            </div>
            <div className="flex space-x-6 text-gray-300">
              <Link href="/privacy-policy" className="hover:text-blue-400 transition-colors font-medium">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-blue-400 transition-colors font-medium">Terms of Service</Link>
              <Link href="/cookie-policy" className="hover:text-blue-400 transition-colors font-medium">Cookie Policy</Link>
              <Link href="/disclaimer" className="hover:text-blue-400 transition-colors font-medium">Disclaimer</Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-8 right-8 w-16 h-16 bg-blue-600 border-4 border-white transform rotate-45 opacity-20"></div>
        <div className="absolute bottom-8 left-8 w-12 h-12 bg-white border-4 border-blue-600 opacity-20"></div>
      </div>
    </footer>
  );
};

export default Footer;