import React from 'react';
import { Home } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <a href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-primary mb-4">
              <Home size={28} className="text-primary" />
              <span>bittada</span>
            </a>
            <p className="text-gray-500 text-sm max-w-xs mb-6 leading-relaxed">
              The premium marketplace for furniture, interior design, and home services.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">For Customers</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-accent transition-colors">Find Professionals</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Shop Furniture</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Project Inspiration</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">How it works</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">For Professionals</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-accent transition-colors">Join Directory</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Pro Resources</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">Company</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; 2026 bittada. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
