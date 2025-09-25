
import React from 'react';

const specials = [
  { name: "Chef's Special Grill", price: "$55.00", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
  { name: "Seasonal Seafood Platter", price: "$75.00", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
  { name: "Truffle Infused Pasta", price: "$40.00", img: "https://images.unsplash.com/photo-1598866594240-a924bb750c3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
];

const Specials = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">Today's Specials</h2>
          <p className="text-gray-600">
            Don't miss out on our chef's special creations for today, available for a limited time.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specials.map((special, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl shadow-lg">
              <img src={special.img} alt={special.name} className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-end p-6">
                <h3 className="text-white text-2xl font-bold">{special.name}</h3>
                <p className="text-primary text-xl font-semibold">{special.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specials;
