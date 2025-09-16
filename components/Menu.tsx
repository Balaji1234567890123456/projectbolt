import React, { useState } from 'react';
import { Plus, Star, Flame } from 'lucide-react';
import { MenuItem } from '../types';
import { menuItems, categories } from '../data/menuItems';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
}

export const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'Mild': return 'text-green-600';
      case 'Medium': return 'text-orange-600';
      case 'Hot': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getSpiceLevelIcon = (level: string) => {
    const count = level === 'Mild' ? 1 : level === 'Medium' ? 2 : 3;
    return Array.from({ length: count }, (_, i) => (
      <Flame key={i} className="w-3 h-3 fill-current" />
    ));
  };

  return (
    <section id="menu" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Signature Menu</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our collection of authentic biryanis, each recipe perfected over generations
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-orange-600">
                  {item.category}
                </div>
                <div className="absolute top-4 right-4 bg-yellow-400 px-2 py-1 rounded-full flex items-center space-x-1 text-xs font-bold text-orange-800">
                  <Star className="w-3 h-3 fill-current" />
                  <span>4.8</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg text-gray-800 leading-tight">{item.name}</h3>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.description}</p>
                
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <span className="text-gray-500">Spice:</span>
                    <span className={`font-medium ${getSpiceLevelColor(item.spiceLevel)}`}>
                      {item.spiceLevel}
                    </span>
                    <div className={`flex space-x-1 ${getSpiceLevelColor(item.spiceLevel)}`}>
                      {getSpiceLevelIcon(item.spiceLevel)}
                    </div>
                  </div>
                  <span className="text-gray-500 text-xs">{item.servingSize}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-orange-600">₹{item.price}</span>
                  </div>
                  
                  <button
                    onClick={() => onAddToCart(item)}
                    className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};