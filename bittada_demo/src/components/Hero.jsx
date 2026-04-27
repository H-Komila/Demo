import React from 'react';
import { Search } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-[600px] flex items-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/images/hero_bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-white">
            Your home, <br/> crafted to perfection.
          </h1>
          <p className="text-xl mb-10 opacity-90 font-light">
            The premium marketplace for custom furniture, expert craftsmen, and complete interior solutions.
          </p>

          {/* Search Block */}
          <div className="bg-white rounded-lg p-2 flex flex-col md:flex-row items-center shadow-xl max-w-xl gap-2 md:gap-0">
            <select className="bg-transparent border-none outline-none px-4 py-3 text-gray-700 font-medium cursor-pointer md:border-r md:border-gray-200 w-full md:w-auto focus:ring-0">
              <option>All Services</option>
              <option>Find Pros</option>
              <option>Shop Products</option>
              <option>Inspiration</option>
            </select>
            <div className="flex-1 flex items-center px-4 w-full">
              <Search size={20} className="text-gray-400 shrink-0" />
              <input 
                type="text" 
                placeholder="What do you need help with?" 
                className="w-full bg-transparent border-none outline-none ml-3 text-gray-800 placeholder-gray-400 focus:ring-0"
              />
            </div>
            <button className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3 rounded-md font-medium bg-accent text-white hover:bg-accent-hover transition-colors whitespace-nowrap">
              Search
            </button>
          </div>
          
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium">
            <span className="opacity-80">Popular:</span>
            <a href="#" className="hover:underline transition-all">Custom Kitchens</a>
            <a href="#" className="hover:underline transition-all">Sofa Repair</a>
            <a href="#" className="hover:underline transition-all">Interior Design</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
