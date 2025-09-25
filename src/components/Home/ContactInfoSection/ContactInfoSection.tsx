
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const ContactInfoSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 border border-gray-200 rounded-xl">
            <MapPin className="text-primary mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Our Address</h3>
            <p className="text-gray-600">123 Gourmet Street, Culinary District, City</p>
          </div>
          <div className="p-8 border border-gray-200 rounded-xl">
            <Phone className="text-primary mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Phone Number</h3>
            <p className="text-gray-600">+1 (123) 456-7890</p>
          </div>
          <div className="p-8 border border-gray-200 rounded-xl">
            <Mail className="text-primary mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Email Address</h3>
            <p className="text-gray-600">info@gourmethaven.com</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfoSection;
