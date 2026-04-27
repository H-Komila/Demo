import React from 'react';
import { Wrench, Armchair, PenTool, Truck, Droplets, Ruler } from 'lucide-react';

const services = [
  { icon: Armchair, name: 'Custom Manufacturing', desc: 'Made to your exact specs' },
  { icon: PenTool, name: 'Design & Planning', desc: '3D visualization & drafts' },
  { icon: Wrench, name: 'Repair & Restoration', desc: 'Give furniture a second life' },
  { icon: Truck, name: 'Delivery & Logistics', desc: 'Safe transport & handling' },
  { icon: Ruler, name: 'Measurement', desc: 'Professional home visits' },
  { icon: Droplets, name: 'Cleaning & Care', desc: 'Upholstery & wood care' },
];

const ServicesPreview = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-2">Explore our ecosystem</h2>
        <p className="text-lg text-gray-500 mb-10 max-w-2xl">Everything you need for your space, in one place.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col items-center text-center group border border-gray-100">
              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-300">
                <service.icon size={28} className={idx === 0 ? "text-primary group-hover:text-white" : "text-gray-500 group-hover:text-white"} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{service.name}</h3>
              <p className="text-xs text-gray-500">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
