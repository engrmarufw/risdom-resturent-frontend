import React from 'react';
import { Coffee, Truck, Calendar, Wine, Cake, Activity } from 'lucide-react';

const ServicesSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider">OUR SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">Exquisite Dining Experience</h2>
          <p className="text-gray-600">
            We offer a range of services designed to make your dining experience exceptional, from intimate dinners to large celebrations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Service Cards */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow group">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-primary text-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Coffee />
            </div>
            <h3 className="text-xl font-bold mb-3">Fine Dining</h3>
            <p className="text-gray-600">
              Experience our elegant dining room with expertly crafted menus and impeccable service for a memorable evening.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow group">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-primary text-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Truck />
            </div>
            <h3 className="text-xl font-bold mb-3">Delivery</h3>
            <p className="text-gray-600">
              Enjoy our restaurant-quality meals in the comfort of your home with our fast and reliable delivery service.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow group">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-primary text-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Calendar />
            </div>
            <h3 className="text-xl font-bold mb-3">Catering</h3>
            <p className="text-gray-600">
              Make your events special with our catering services, offering customized menus for any occasion.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow group">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-primary text-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Wine />
            </div>
            <h3 className="text-xl font-bold mb-3">Wine Pairing</h3>
            <p className="text-gray-600">
              Our sommeliers will guide you through our extensive wine collection to find the perfect match for your meal.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow group">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-primary text-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Cake />
            </div>
            <h3 className="text-xl font-bold mb-3">Special Events</h3>
            <p className="text-gray-600">
              Celebrate your special moments with us. We create personalized experiences for birthdays, anniversaries, and more.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow group">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-primary text-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Activity />
            </div>
            <h3 className="text-xl font-bold mb-3">Cooking Classes</h3>
            <p className="text-gray-600">
              Learn the secrets behind our signature dishes with hands-on cooking classes led by our executive chef.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
