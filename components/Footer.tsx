import React from 'react';
import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">B</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Biryani Palace</h3>
                <p className="text-gray-400 text-sm">Royal Taste</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Serving authentic Indian biryani with traditional recipes and fresh ingredients since 1995.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-600" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-600" />
                <span>info@biryanipalace.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-600 mt-1" />
                <span>123 Biryani Street, Food City, FC 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-orange-600" />
                <span>11:00 AM - 11:00 PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#menu" className="text-gray-400 hover:text-orange-600 transition-colors">Our Menu</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-orange-600 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">Special Offers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">Catering</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="bg-gray-800 hover:bg-orange-600 p-3 rounded-full transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-orange-600 p-3 rounded-full transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-orange-600 p-3 rounded-full transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              Follow us for updates on new dishes and special offers!
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Biryani Palace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};