
import React from 'react';

const FeaturedPost = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Featured Post</h2>
            <h3 className="text-2xl font-bold mb-3">The Secret to Our Perfect Risotto</h3>
            <p className="text-gray-600 mb-4">Discover the techniques and passion that go into creating our signature risotto, a dish that has won the hearts of many. Our head chef, Marco, shares his secrets and the story behind this beloved dish.</p>
            <a href="#" className="text-primary font-semibold hover:text-green-600">Read More &rarr;</a>
          </div>
          <div className="order-1 lg:order-2">
            <img src="https://images.unsplash.com/photo-1595908129746-57ca5b98559c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" alt="Featured Post" className="rounded-xl shadow-xl w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPost;
