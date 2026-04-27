import React from 'react';

const InspoGallery = () => {
  const items = [
    { id: 1, src: '/images/insp_1.png', tag: 'Modern Kitchen', span: 'md:col-span-2 md:row-span-2' },
    { id: 2, src: '/images/insp_2.png', tag: 'Scandinavian Bedroom', span: 'md:col-span-1 md:row-span-1' },
    { id: 3, src: '/images/insp_3.png', tag: 'Home Office', span: 'md:col-span-1 md:row-span-1' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Get Inspired</h2>
            <p className="text-lg text-gray-500 mb-0">Browse real projects completed by our professionals.</p>
          </div>
          <button className="inline-flex items-center justify-center px-6 py-2 border border-gray-200 rounded-md font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300 transition-colors">
            View Gallery
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:h-[600px]">
          {items.map((item) => (
            <div 
              key={item.id} 
              className={`relative rounded-xl overflow-hidden group cursor-pointer h-64 md:h-auto ${item.span}`}
            >
              <img 
                src={item.src} 
                alt={item.tag} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InspoGallery;
