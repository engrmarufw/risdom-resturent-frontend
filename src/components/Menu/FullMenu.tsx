
'use client';

import React, { useState } from 'react';

const menu = {
  Starters: [
    { name: 'Almond Baked Brie', price: '$18.99', description: 'Creamy brie baked to perfection with toasted almonds, served with artisan crackers.' },
    { name: 'Calamari Fritti', price: '$16.50', description: 'Lightly breaded and fried calamari, served with a spicy marinara sauce.' },
  ],
  'Main Courses': [
    { name: 'Filet Mignon', price: '$45.00', description: '8oz center-cut filet, served with garlic mashed potatoes and grilled asparagus.' },
    { name: 'Pan-Seared Salmon', price: '$32.00', description: 'Crispy skin salmon with a lemon-dill sauce, over a bed of quinoa.' },
  ],
  Desserts: [
    { name: 'Chocolate Lava Cake', price: '$12.00', description: 'Warm chocolate cake with a molten center, served with vanilla bean ice cream.' },
    { name: 'New York Cheesecake', price: '$10.00', description: 'Classic cheesecake with a graham cracker crust and a berry coulis.' },
  ],
  Beverages: [
    { name: 'Freshly Squeezed Orange Juice', price: '$6.00', description: '100% pure and fresh orange juice.' },
    { name: 'Artisanal Coffee', price: '$5.00', description: 'Locally roasted, single-origin coffee, brewed to perfection.' },
  ],
};

const FullMenu = () => {
  const [activeCategory, setActiveCategory] = useState('Starters');

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/4">
            <ul className="space-y-2">
              {Object.keys(menu).map((category) => (
                <li key={category}>
                  <button
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left p-4 rounded-lg transition-colors ${
                      activeCategory === category
                        ? 'bg-primary text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full md:w-3/4 md:pl-8 mt-8 md:mt-0">
            {Object.entries(menu).map(([category, items]) => (
              <div key={category} id={category} className="mb-12">
                <h3 className="text-2xl font-bold mb-6">{category}</h3>
                <div className="space-y-6">
                  {items.map((item, i) => (
                    <div key={i} className="flex justify-between">
                      <div>
                        <h4 className="font-bold">{item.name}</h4>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </div>
                      <p className="text-lg font-semibold text-primary">{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FullMenu;
