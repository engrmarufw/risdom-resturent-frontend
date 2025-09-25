import AboutSection from '@/components/Home/AboutSection/AboutSection';
import CTASection from '@/components/Home/CTASection/CTASection';
import Hero from '@/components/Home/Hero/Hero';
import MenuSection from '@/components/Home/MenuSection/MenuSection';
import ReservationSection from '@/components/Home/ReservationSection/ReservationSection';
import ServicesSection from '@/components/Home/ServicesSection/ServicesSection';
import TestimonialsSection from '@/components/Home/TestimonialsSection/TestimonialsSection';
import React from 'react';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <CTASection />
      <MenuSection />
      <TestimonialsSection />
      <ReservationSection />
    </div>
  );
};

export default HomePage;