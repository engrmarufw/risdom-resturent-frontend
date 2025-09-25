import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    { name: "Sarah Johnson", role: "Food Blogger", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330", text: "The dining experience was exceptional. Every dish was a masterpiece of flavor and presentation. The service was impeccable.", rating: 5 },
    { name: "Michael Thompson", role: "Regular Customer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d", text: "I've been to many fine dining restaurants, but Gourmet Haven stands out. The attention to detail and flavor combinations are extraordinary.", rating: 5 },
    { name: "Jessica & Robert Miller", role: "Celebrated Anniversary", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2", text: "The perfect place for our anniversary dinner. Romantic ambiance, exquisite food, and staff went above and beyond to make it special.", rating: 4.5 },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">What Our Customers Say</h2>
          <p className="text-gray-600">We take pride in providing exceptional dining experiences. Here's what our guests have to say about us.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="flex text-secondary">
                  {Array.from({length: Math.floor(t.rating)}).map((_, i) => <Star key={i} size={16} />)}
                  {t.rating % 1 !== 0 && <StarHalf size={16} />}
                </div>
              </div>
              <p className="text-gray-600 mb-6">"{t.text}"</p>
              <div className="flex items-center">
                <img src={t.img + "?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="ml-4">
                  <h4 className="font-semibold">{t.name}</h4>
                  <span className="text-gray-500 text-sm">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
