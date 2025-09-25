
import CTASection from '@/components/Home/CTASection/CTASection';
import ServicesList from '@/components/Services/ServicesList';
import WhyChooseUs from '@/components/Services/WhyChooseUs';
import React from 'react';

const ServicesPage = () => {
  return (
    <div className="bg-gray-50">
      <section
        className="hero-section pt-32 pb-24 flex items-center justify-center text-center text-white bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80')",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
              Our Services
            </h1>
            <p className="text-xl mb-10">
              Discover the range of services we offer to make your dining experience unforgettable.
            </p>
          </div>
        </div>
      </section>
      <ServicesList />
      <WhyChooseUs />
      <CTASection />
    </div>
  );
};

export default ServicesPage;
