"use client"
import React, { useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';

// Menu data
const menuData = [
  { name: 'Almond Baked Brie', category: 'Starters', price: '$18.99', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38', desc: 'Creamy brie baked to perfection with toasted almonds, served with artisan crackers.', rating: 4.9 },
  { name: 'Tuscan Flatbread', category: 'Lunch', price: '$16.50', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47', desc: 'Thin crust flatbread topped with sun-dried tomatoes, olives, fresh basil, and mozzarella.', rating: 4.7 },
  { name: 'Spicy Clup', category: 'Dinner', price: '$22.00', img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8', desc: 'Fresh clup prepared with a blend of spices, herbs, and white wine sauce.', rating: 4.8 },
  { name: 'Pancakes', category: 'Breakfast', price: '$12.50', img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2', desc: 'Fluffy pancakes served with maple syrup and fresh fruits.', rating: 4.6 },
  { name: 'Chocolate Cake', category: 'Desserts', price: '$9.99', img: 'https://images.unsplash.com/photo-1562440499-64fae31fae7b', desc: 'Rich chocolate cake with ganache and berries.', rating: 4.9 },
  { name: 'Fresh Lemonade', category: 'Beverages', price: '$5.00', img: 'https://images.unsplash.com/photo-1571091718767-38a917b7b6ec', desc: 'Refreshing lemonade with a hint of mint.', rating: 4.5 },
];

const categories = ['All', 'Starters', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Beverages'];

const MenuSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter menu items based on selected category
  const filteredMenu = selectedCategory === 'All'
    ? menuData
    : menuData.filter(item => item.category === selectedCategory);

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider">OUR MENU</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">Delicious Specialties</h2>
          <p className="text-gray-600">
            Explore our curated selection of signature dishes crafted with passion and the finest ingredients.
          </p>
        </div>

        {/* Menu Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(category)}
              className={`menu-category px-5 py-2 rounded-full font-semibold transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 hover:bg-primary hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative overflow-hidden">
                <img
                  src={`${item.img}?ixlib=rb-4.0.3&auto=format&fit=crop&w=81&q=80`}
                  alt={item.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 bg-primary text-white py-1 px-3 rounded-full text-sm font-semibold">{item.price}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                <div className="flex justify-between items-center">
                  <a href="#" className="text-primary font-semibold hover:text-green-600 flex items-center group">
                    Order Now <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                  </a>
                  <div className="flex items-center">
                    <Star className="text-secondary" size={16} />
                    <span className="ml-1 text-gray-600">{item.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-green-600 group">
            View Full Menu <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
