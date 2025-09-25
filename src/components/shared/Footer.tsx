import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Logo & Description */}
          <div>
            <img src="/assets/images/logo/logo1.png" alt="Logo" className="h-10 mb-6" />
            <p className="text-gray-400 mb-6">
              Experience the art of fine dining with our exquisite cuisine, impeccable service, and elegant ambiance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home','About Us','Menu','Reservation','Gallery','Contact'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Opening Hours</h3>
            <ul className="space-y-3">
              <li className="flex justify-between text-gray-400"><span>Monday - Friday</span><span>9:00 AM - 10:00 PM</span></li>
              <li className="flex justify-between text-gray-400"><span>Saturday</span><span>10:00 AM - 11:00 PM</span></li>
              <li className="flex justify-between text-gray-400"><span>Sunday</span><span>11:00 AM - 9:00 PM</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-green-500 mt-1 mr-3" size={18} />
                <span className="text-gray-400">123 Gourmet Street, Culinary District, City</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-green-500 mr-3" size={18} />
                <span className="text-gray-400">+1 (123) 456-7890</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-green-500 mr-3" size={18} />
                <span className="text-gray-400">info@gourmethaven.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} Gourmet Haven. All rights reserved. Developed by{' '}
            <a href="https://www.facebook.com/engrmarufw" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline">
              Maruf Ahamed
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
