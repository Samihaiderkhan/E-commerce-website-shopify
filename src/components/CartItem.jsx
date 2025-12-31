import React from 'react';
import { useCart } from '../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value);
    updateQuantity(item.id, newQuantity);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 p-4 border border-gray-200 rounded-lg">
      {/* Product Image */}
      <div className="w-24 h-24 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-md"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {item.name}
        </h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-400">★</span>
          <span className="text-gray-500">{item.rating}</span>
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
        >
          −
        </button>
        
        <select
          value={item.quantity}
          onChange={handleQuantityChange}
          className="px-3 py-1 border border-gray-300 rounded text-center"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
        >
          +
        </button>
      </div>

      {/* Price & Remove */}
      <div className="flex flex-col items-end gap-2">
        <div className="text-xl font-bold text-gray-900">
          ${(item.price * item.quantity).toFixed(2)}
        </div>
        <div className="text-sm text-gray-500">
          ${item.price.toFixed(2)} × {item.quantity}
        </div>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;