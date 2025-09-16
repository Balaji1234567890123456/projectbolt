import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Hyderabadi Chicken Biryani',
    description: 'Authentic Hyderabadi style biryani with tender chicken, aromatic basmati rice, and traditional spices',
    price: 299,
    image: 'https://images.pexels.com/photos/15146310/pexels-photo-15146310.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Chicken Biryani',
    spiceLevel: 'Medium',
    servingSize: '1-2 people'
  },
  {
    id: '2',
    name: 'Lucknowi Mutton Biryani',
    description: 'Royal Lucknowi style biryani with succulent mutton pieces, aged basmati rice, and dum cooking',
    price: 399,
    image: 'https://images.pexels.com/photos/11115051/pexels-photo-11115051.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Mutton Biryani',
    spiceLevel: 'Hot',
    servingSize: '1-2 people'
  },
  {
    id: '3',
    name: 'Kolkata Chicken Biryani',
    description: 'Famous Kolkata style biryani with potato, tender chicken, and aromatic long grain rice',
    price: 279,
    image: 'https://images.pexels.com/photos/11455516/pexels-photo-11455516.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Chicken Biryani',
    spiceLevel: 'Mild',
    servingSize: '1-2 people'
  },
  {
    id: '4',
    name: 'Vegetable Dum Biryani',
    description: 'Fresh seasonal vegetables cooked with fragrant basmati rice and traditional biryani spices',
    price: 199,
    image: 'https://images.pexels.com/photos/8629071/pexels-photo-8629071.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Vegetable Biryani',
    spiceLevel: 'Medium',
    servingSize: '1-2 people'
  },
  {
    id: '5',
    name: 'Prawns Biryani Special',
    description: 'Coastal style biryani with fresh prawns, coconut milk, and aromatic spices',
    price: 349,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Seafood Biryani',
    spiceLevel: 'Hot',
    servingSize: '1-2 people'
  },
  {
    id: '6',
    name: 'Family Pack Chicken Biryani',
    description: 'Large portion of our signature chicken biryani perfect for family gatherings',
    price: 599,
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Family Pack',
    spiceLevel: 'Medium',
    servingSize: '4-5 people'
  },
  {
    id: '7',
    name: 'Egg Biryani Delight',
    description: 'Hard-boiled eggs cooked with spiced rice and caramelized onions',
    price: 179,
    image: 'https://images.pexels.com/photos/6210962/pexels-photo-6210962.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Egg Biryani',
    spiceLevel: 'Mild',
    servingSize: '1 person'
  },
  {
    id: '8',
    name: 'Paneer Tikka Biryani',
    description: 'Marinated paneer tikka pieces layered with fragrant basmati rice',
    price: 249,
    image: 'https://images.pexels.com/photos/5560698/pexels-photo-5560698.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Vegetable Biryani',
    spiceLevel: 'Medium',
    servingSize: '1-2 people'
  }
];

export const categories = [
  'All',
  'Chicken Biryani',
  'Mutton Biryani',
  'Vegetable Biryani',
  'Seafood Biryani',
  'Egg Biryani',
  'Family Pack'
];