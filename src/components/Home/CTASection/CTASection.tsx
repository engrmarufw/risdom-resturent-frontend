import React from 'react';

const CTASection = () => {
  return (
    <section
      className="py-24 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80')",
      }}
    >
      <div className="container mx-auto px-4 text-center text-white">
        <span className="text-secondary font-semibold uppercase tracking-wider">SPECIAL PROMOTION</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-6">
          Enjoy 29% Off Your Next Family Dinner
        </h2>
        <p className="text-xl max-w-2xl mx-auto mb-10">
          Gather your loved ones and create beautiful memories around our table with this exclusive limited-time offer.
        </p>
        <a
          href="#"
          className="bg-primary hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md hover:shadow-lg"
        >
          Reserve Now
        </a>
      </div>
    </section>
  );
};

export default CTASection;
