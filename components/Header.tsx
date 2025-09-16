import React from 'react';
import { ShoppingCart, Phone, MapPin, Clock } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onOrdersClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onOrdersClick }) => {
  return (
    <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm border-b border-orange-500 border-opacity-30">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>123 Biryani Street, Food City</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Open: 11:00 AM - 11:00 PM</span>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-orange-800">B</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Biryani Palace</h1>
              <p className="text-orange-100 text-sm hidden md:block">Authentic Flavors, Royal Taste</p>
            </div>
          </div>

          <nav className="flex items-center space-x-6">
            <button
              onClick={onOrdersClick}
              className="hidden md:flex items-center space-x-2 hover:text-orange-200 transition-colors"
            >
              <span>My Orders</span>
            </button>
            
            <button
              onClick={onCartClick}
              className="relative flex items-center space-x-2 bg-orange-500 hover:bg-orange-400 px-4 py-2 rounded-lg transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden md:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-orange-800 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};