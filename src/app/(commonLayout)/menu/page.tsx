
import FullMenu from '@/components/Menu/FullMenu';
import Specials from '@/components/Menu/Specials';
import React from 'react';

const MenuPage = () => {
  return (
    <div className="bg-gray-50">
      <section
        className="hero-section pt-32 pb-24 flex items-center justify-center text-center text-white bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80')",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
              Our Menu
            </h1>
            <p className="text-xl mb-10">
              Explore our delicious and diverse menu, crafted with the freshest ingredients.
            </p>
          </div>
        </div>
      </section>
      <Specials />
      <FullMenu />
    </div>
  );
};

export default MenuPage;
