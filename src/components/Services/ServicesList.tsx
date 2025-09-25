
import React from 'react';
import { Coffee, Truck, Calendar, Wine, Cake, Activity } from 'lucide-react';

const services = [
  { icon: <Coffee />, title: 'Fine Dining', description: 'Experience our elegant dining room with expertly crafted menus and impeccable service for a memorable evening.' },
  { icon: <Truck />, title: 'Delivery', description: 'Enjoy our restaurant-quality meals in the comfort of your home with our fast and reliable delivery service.' },
  { icon: <Calendar />, title: 'Catering', description: 'Make your events special with our catering services, offering customized menus for any occasion.' },
  { icon: <Wine />, title: 'Wine Pairing', description: 'Our sommeliers will guide you through our extensive wine collection to find the perfect match for your meal.' },
  { icon: <Cake />, title: 'Special Events', description: 'Celebrate your special moments with us. We create personalized experiences for birthdays, anniversaries, and more.' },
  { icon: <Activity />, title: 'Cooking Classes', description: 'Learn the secrets behind our signature dishes with hands-on cooking classes led by our executive chef.' },
];

const ServicesList = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="p-8 text-center border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-block bg-green-100 text-primary p-4 rounded-full mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
