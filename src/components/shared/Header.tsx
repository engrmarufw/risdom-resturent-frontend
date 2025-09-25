"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/menu", label: "Menu" },
    { href: "/blog", label: "Blog" },
    { href: "/contact-us", label: "Contact Us" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md transition-all duration-300" id="header">
      <div className="container mx-auto flex items-center justify-between p-4 lg:p-5">

        {/* Logo - Better responsive sizing */}
        <div className="w-32 md:w-40">
          <Link href="/" className="block">
            <img src="/assets/images/logo/logo1.png" alt="Logo" className="h-10" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:block">
          <ul className="flex justify-center space-x-2 xl:space-x-4">
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.href}
                  className="text-dark uppercase font-semibold hover:text-primary transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-primary after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full px-2 py-1 text-sm xl:text-base"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA + Social Icons */}
        <div className="hidden md:flex items-center">
          <Link
            href="/book-table"
            className="bg-primary text-white uppercase font-semibold px-4 py-2 md:px-5 md:py-2.5 rounded-full hover:bg-green-600 transition-colors mr-4 shadow-md hover:shadow-lg text-sm md:text-base"
          >
            Book a Table
          </Link>
          <div className="flex space-x-3 md:space-x-4">
            <a href="#" aria-label="Facebook" className="text-dark hover:text-primary transition-colors">
              <Facebook className="w-4 h-4 md:w-5 md:h-5" />
            </a>
            <a href="#" aria-label="Twitter" className="text-dark hover:text-primary transition-colors">
              <Twitter className="w-4 h-4 md:w-5 md:h-5" />
            </a>
            <a href="#" aria-label="Instagram" className="text-dark hover:text-primary transition-colors">
              <Instagram className="w-4 h-4 md:w-5 md:h-5" />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center lg:hidden">
          {/* Show CTA button on tablet sizes */}
          <Link
            href="/book-table"
            className="bg-primary text-white uppercase font-semibold px-3 py-1.5 rounded-full hover:bg-green-600 transition-colors mr-3 shadow-md hover:shadow-lg text-sm md:hidden"
          >
            Book
          </Link>
          <button 
            id="mobile-menu-button" 
            className="text-dark focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-white shadow-lg transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <nav className="container mx-auto px-4 py-4">
          <ul className="flex flex-col space-y-4">
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.href}
                  className="block text-dark uppercase font-semibold hover:text-primary transition-colors py-2 border-b border-gray-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Social Icons in Mobile Menu */}
          <div className="flex justify-center space-x-6 mt-6 pt-4 border-t border-gray-100">
            <a href="#" aria-label="Facebook" className="text-dark hover:text-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Twitter" className="text-dark hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Instagram" className="text-dark hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;