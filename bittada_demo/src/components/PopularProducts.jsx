import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';

const products = [
  { id: 1, name: 'Milo Lounge Chair', price: '$850', condition: 'New', image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&q=80' },
  { id: 2, name: 'Vintage Oak Table', price: '$1,200', condition: 'Restored', image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=400&q=80' },
  { id: 3, name: 'Minimalist Shelf', price: '$240', condition: 'New', image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=400&q=80' },
  { id: 4, name: 'Leather Sofa', price: '$1,950', condition: 'Outlet', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80' },
];

const PopularProducts = () => {
  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Marketplace Finds</h2>
            <p className="text-lg text-gray-500 mb-0">Shop new, outlet, and verified second-hand items.</p>
          </div>
          <button className="inline-flex items-center justify-center px-6 py-2 border border-gray-200 rounded-md font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300 transition-colors">
            Shop All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl overflow-hidden hover:shadow-xl hover:border-transparent border border-gray-100 transition-all duration-300 group cursor-pointer">
              <div className="h-64 relative overflow-hidden bg-gray-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart size={18} />
                </button>
                <div className="absolute top-3 left-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${product.condition === 'New' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-800'}`}>
                    {product.condition}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg text-gray-900 mb-1">{product.name}</h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="font-bold text-xl text-gray-900">{product.price}</span>
                  <button className="p-2 bg-gray-100 rounded-full hover:bg-accent hover:text-white transition-colors text-gray-700">
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
