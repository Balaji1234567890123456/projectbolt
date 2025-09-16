import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { Orders } from './components/Orders';
import { Footer } from './components/Footer';
import { useCart } from './hooks/useCart';
import { useOrders } from './hooks/useOrders';
import { Order } from './types';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartItemsCount,
    clearCart
  } = useCart();

  const { orders, addOrder } = useOrders();

  const handlePlaceOrder = (order: Order) => {
    addOrder(order);
    // Simulate order status updates
    setTimeout(() => {
      // This would typically be handled by a backend service
      console.log('Order status updated');
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartCount={getCartItemsCount()}
        onCartClick={() => setIsCartOpen(true)}
        onOrdersClick={() => setIsOrdersOpen(true)}
      />
      
      <Hero />
      
      <Menu onAddToCart={addToCart} />
      
      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveFromCart={removeFromCart}
        cartTotal={getCartTotal()}
        onPlaceOrder={handlePlaceOrder}
        onClearCart={clearCart}
      />

      <Orders
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
      />
    </div>
  );
}

export default App;