import React from 'react';
import { X, Clock, CheckCircle, Truck, Package } from 'lucide-react';
import { Order } from '../types';

interface OrdersProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const Orders: React.FC<OrdersProps> = ({ isOpen, onClose, orders }) => {
  if (!isOpen) return null;

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return <Package className="w-5 h-5 text-orange-600" />;
      case 'cooking':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'ready':
        return <Truck className="w-5 h-5 text-purple-600" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return 'Preparing Order';
      case 'cooking':
        return 'Cooking in Progress';
      case 'ready':
        return 'Out for Delivery';
      case 'delivered':
        return 'Delivered';
      default:
        return 'Unknown Status';
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return 'bg-orange-100 text-orange-800';
      case 'cooking':
        return 'bg-blue-100 text-blue-800';
      case 'ready':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="absolute right-0 top-0 h-full w-full md:w-96 bg-white shadow-xl overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="bg-orange-600 text-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">My Orders</h2>
              <button
                onClick={onClose}
                className="hover:bg-orange-700 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Package className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No orders yet</h3>
                <p className="text-gray-500">Your order history will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-800">Order #{order.id.slice(-6)}</h3>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2 ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      {order.items.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">
                            {item.name} × {item.quantity}
                          </span>
                          <span className="font-medium">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold">Total</span>
                        <span className="font-semibold text-orange-600">₹{order.total}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Order Time</span>
                        <span>{new Date(order.orderTime).toLocaleString()}</span>
                      </div>
                      {order.status !== 'delivered' && (
                        <div className="flex items-center space-x-2 mt-2 text-sm text-green-600">
                          <Clock className="w-4 h-4" />
                          <span>Estimated delivery: {order.estimatedTime} minutes</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <div className="text-sm text-gray-600">
                        <strong>Delivery Address:</strong>
                        <p className="mt-1">{order.customerInfo.address}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};