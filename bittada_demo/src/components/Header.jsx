import React, { useState } from 'react';
import { Search, ShoppingCart, User, Home, ChevronDown, Menu, X } from 'lucide-react';
import MegaMenu from './MegaMenu';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-primary">
          <Home size={28} className="text-primary" />
          <span>bittada</span>
        </a>

        {/* Desktop Navigation & Mega Menu Trigger */}
        <nav className="hidden lg:flex items-center gap-6">
          <div className="group relative">
            <span className="font-medium text-gray-900 py-6 px-2 flex items-center gap-1 cursor-pointer hover:text-accent transition-colors">
              Explore 
              <ChevronDown size={16} />
            </span>
            <div className="absolute top-full left-0 w-screen max-w-[100vw] -ml-[calc((100vw-min(1280px,100vw))/2)] opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-250 ease-out z-40">
               <MegaMenu />
            </div>
          </div>
          <a href="#" className="font-medium text-gray-900 py-6 px-2 hover:text-accent transition-colors">Find Pros</a>
          <a href="#" className="font-medium text-gray-900 py-6 px-2 hover:text-accent transition-colors">Shop Products</a>
          <a href="#" className="font-medium text-gray-900 py-6 px-2 hover:text-accent transition-colors">Inspiration</a>
        </nav>

        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-[400px] border border-transparent focus-within:bg-white focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/10 transition-all">
          <Search size={18} className="text-gray-500" />
          <input 
            type="text" 
            placeholder="Search for furniture, pros, or services..." 
            className="border-none bg-transparent outline-none w-full ml-2 text-sm text-gray-900"
          />
        </div>

        {/* Actions & Mobile Burger */}
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors" aria-label="Cart">
            <ShoppingCart size={20} />
          </button>
          <button className="hidden sm:block p-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors" aria-label="Account">
            <User size={20} />
          </button>
          <a href="#" className="hidden lg:flex inline-flex items-center justify-center px-6 py-2 rounded-md font-medium text-sm bg-primary text-white hover:bg-primary-hover transition-colors">
            Join as Pro
          </a>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-lg z-50">
          <div className="px-4 py-4 flex flex-col gap-4">
            <a href="#" className="font-medium text-lg text-gray-900 pb-2 border-b border-gray-100">Explore Services & Products</a>
            <a href="#" className="font-medium text-lg text-gray-900 pb-2 border-b border-gray-100">Find Pros</a>
            <a href="#" className="font-medium text-lg text-gray-900 pb-2 border-b border-gray-100">Shop Products</a>
            <a href="#" className="font-medium text-lg text-gray-900 pb-2 border-b border-gray-100">Inspiration</a>
            
            <div className="pt-4 flex flex-col gap-3">
              <button className="inline-flex items-center justify-center px-4 py-2 rounded-md font-medium text-primary border border-gray-200 hover:bg-gray-50">
                Sign In
              </button>
              <button className="inline-flex items-center justify-center px-4 py-2 rounded-md font-medium bg-primary text-white hover:bg-primary-hover">
                Join as Pro
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
