
import React from 'react';

const WhyChooseUs = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">Why Choose Us?</h2>
          <p className="text-gray-600">
            We are committed to providing an exceptional dining experience. Here are a few reasons why our guests choose us.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-primary">98%</h3>
            <p className="text-gray-600">Positive Reviews</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-primary">20+</h3>
            <p className="text-gray-600">Years of Experience</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-primary">50+</h3>
            <p className="text-gray-600">Signature Dishes</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-primary">100%</h3>
            <p className="text-gray-600">Fresh Ingredients</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
