import React from 'react';
import { 
  Armchair, PenTool, Wrench, Truck, Hammer, 
  Droplets, Scissors, Users, ShoppingBag, Ruler, CreditCard
} from 'lucide-react';

const categories = [
  {
    title: 'Manufacturing & Design',
    items: [
      { name: 'Custom furniture production', icon: Armchair },
      { name: 'Mass production', icon: Armchair },
      { name: '3D/Sketch manufacturing', icon: PenTool },
      { name: 'Office & commercial furniture', icon: Armchair },
      { name: 'Interior design', icon: PenTool },
      { name: '3D visualization', icon: PenTool },
      { name: 'CAD technical drawings', icon: Ruler },
      { name: 'Material/color consultation', icon: Scissors },
    ]
  },
  {
    title: 'Maintenance & Logistics',
    items: [
      { name: 'Furniture repair & restoration', icon: Wrench },
      { name: 'Upholstery replacement', icon: Scissors },
      { name: 'Repainting & refinishing', icon: Droplets },
      { name: 'Furniture delivery', icon: Truck },
      { name: 'Specialized transportation', icon: Truck },
      { name: 'Furniture assembly', icon: Hammer },
      { name: 'Wall/ceiling installation', icon: Hammer },
      { name: 'Upholstery cleaning', icon: Droplets },
    ]
  },
  {
    title: 'Marketplace & Materials',
    items: [
      { name: 'New furniture', icon: ShoppingBag },
      { name: 'Second-hand furniture', icon: ShoppingBag },
      { name: 'Outlet / discounted', icon: ShoppingBag },
      { name: 'Wood / MDF / DSP', icon: Scissors },
      { name: 'Furniture hardware', icon: Wrench },
      { name: 'Fabrics and leather', icon: Scissors },
      { name: 'Paints and chemicals', icon: Droplets },
    ]
  },
  {
    title: 'Pros & Services',
    items: [
      { name: 'Craftsmen directory', icon: Users },
      { name: 'Company listings', icon: Users },
      { name: 'Home measurement visits', icon: Ruler },
      { name: 'Online consultation', icon: Users },
      { name: 'Installment / financing', icon: CreditCard },
      { name: 'Delivery insurance', icon: CreditCard },
      { name: 'Warranty services', icon: CreditCard },
      { name: 'Order tracking', icon: Truck },
    ]
  }
];

const MegaMenu = () => {
  return (
    <div className="w-full bg-white shadow-xl border-t border-b border-gray-200 max-h-[calc(100vh-80px)] overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-4 gap-8">
          {categories.map((col, idx) => (
            <div key={idx}>
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">{col.title}</h3>
              <ul className="flex flex-col gap-3">
                {col.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <a href="#" className="flex items-center gap-2 text-sm text-gray-900 hover:text-accent transition-colors group">
                      <span className="text-gray-400 flex items-center justify-center group-hover:text-accent transition-colors">
                        <item.icon size={16} />
                      </span>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom promo section */}
        <div className="border-t border-gray-100 py-6 mt-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              New Feature
            </span>
            <span className="text-sm font-medium text-gray-700">Get a free 3D project estimation today!</span>
          </div>
          <a href="#" className="text-sm font-semibold text-accent hover:underline">
            Try Estimation Tool &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
