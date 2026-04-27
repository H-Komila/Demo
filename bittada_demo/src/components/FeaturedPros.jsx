import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';

const pros = [
  { id: 1, name: 'WoodCraft Studio', rating: 4.9, reviews: 124, type: 'Manufacturing', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80' },
  { id: 2, name: 'Elena Designs', rating: 5.0, reviews: 89, type: 'Interior Design', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80' },
  { id: 3, name: 'QuickFix Masters', rating: 4.8, reviews: 312, type: 'Repair & Restoration', image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&q=80' },
  { id: 4, name: 'SafeMove Logistics', rating: 4.7, reviews: 201, type: 'Delivery', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=400&q=80' },
];

const FeaturedPros = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Top Rated Professionals</h2>
            <p className="text-lg text-gray-500 mb-0">Find certified experts for your next project.</p>
          </div>
          <button className="inline-flex items-center justify-center px-6 py-2 border border-gray-200 rounded-md font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300 transition-colors">
            View Directory
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pros.map((pro) => (
            <div key={pro.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-transparent transition-all duration-300 cursor-pointer group">
              <div className="h-48 overflow-hidden relative">
                <img src={pro.image} alt={pro.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-full text-success shadow-sm">
                  <ShieldCheck size={20} />
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs font-bold text-accent mb-1 uppercase tracking-wider">{pro.type}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{pro.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="flex items-center text-yellow-400">
                    <Star size={16} fill="currentColor" />
                    <span className="font-medium text-gray-900 ml-1">{pro.rating}</span>
                  </div>
                  <span>({pro.reviews} reviews)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPros;
