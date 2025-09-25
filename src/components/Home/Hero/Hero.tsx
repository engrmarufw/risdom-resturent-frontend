import React from 'react';

const Hero: React.FC = () => {
  return (
    <section
      className="hero-section pt-32 pb-24 flex items-center justify-center text-center text-white bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80')",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto animate-slide-up">
          <span className="text-secondary font-semibold tracking-wider uppercase text-sm">
            EXCLUSIVE OFFER - 20% OFF ON FIRST ORDER
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
            Savor the Flavors of Excellence
          </h1>
          <p className="text-xl mb-10">
            Experience culinary artistry with our chef's specially crafted menu, using only the freshest ingredients to create unforgettable dining moments.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#"
              className="bg-primary hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md hover:shadow-lg"
            >
              Order Now
            </a>
            <a
              href="#"
              className="bg-transparent hover:bg-white hover:text-dark border-2 border-white text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              View Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
