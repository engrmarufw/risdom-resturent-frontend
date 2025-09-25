
import React from 'react';

const PrivateDining = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Private Dining</h2>
            <p className="text-gray-600 mb-4">Host your next event in one of our elegant private dining rooms. Perfect for business meetings, family celebrations, or intimate gatherings, our private spaces offer a sophisticated and exclusive setting.</p>
            <p className="text-gray-600 mb-8">Our team will work with you to create a customized menu and experience that your guests will never forget. Contact us to learn more about our private dining options.</p>
            <a href="/contact-us" className="bg-primary hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-full transition-colors shadow-md hover:shadow-lg">Inquire Now</a>
          </div>
          <div className="order-1 lg:order-2">
            <img src="https://images.unsplash.com/photo-1590846406792-044264a3b25b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" alt="Private Dining" className="rounded-xl shadow-xl w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivateDining;
