
import React from 'react';

const OurStory = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Our Culinary Journey</h2>
            <p className="text-gray-600 mb-4">From a small family-owned eatery to a celebrated dining destination, our story is one of passion, dedication, and a love for food. We started with a simple mission: to bring authentic flavors and heartfelt hospitality to our community.</p>
            <p className="text-gray-600 mb-8">Over the years, we have grown, but our core values remain the same. We believe in the power of food to bring people together, and we are committed to creating a warm and inviting atmosphere where every guest feels like part of our family.</p>
          </div>
          <div className="order-1 lg:order-2">
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" alt="Our Restaurant" className="rounded-xl shadow-xl w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
