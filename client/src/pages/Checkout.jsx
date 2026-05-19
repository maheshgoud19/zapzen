import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CreditCard, MapPin, CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [address, setAddress] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (cart.length === 0 && !success) {
    navigate('/shop');
    return null;
  }

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      const orderData = {
        items: cart.map(item => ({
          productId: item.product._id,
          quantity: item.quantity,
          price: item.product.price
        })),
        totalPrice: getCartTotal(),
        shippingAddress: address
      };
      
      await axios.post('/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setSuccess(true);
      clearCart();
    } catch (err) {
      console.error(err);
      alert('Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-center">
        <CheckCircle className="h-24 w-24 text-green-400 mb-6" />
        <h2 className="text-4xl font-extrabold text-white mb-4">Order Confirmed!</h2>
        <p className="text-xl text-gray-400 mb-8 max-w-md">Thank you for your purchase. We will notify you when it ships.</p>
        <button 
          onClick={() => navigate('/shop')}
          className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-medium transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-grow">
          <form onSubmit={handleCheckout} className="space-y-8">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-indigo-400" /> Shipping Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-400 mb-1">Full Address</label>
                  <textarea
                    id="address"
                    required
                    rows="3"
                    className="block w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                    placeholder="123 Main St, City, Country, Zip"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  ></textarea>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-indigo-400" /> Payment Method
              </h2>
              <p className="text-gray-400 text-sm mb-4">Payment simulation (Cash on Delivery / Testing)</p>
              <div className="p-4 border border-indigo-500/50 rounded-xl bg-indigo-500/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="font-medium">Cash on Delivery</span>
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading || !user}
              className="w-full flex justify-center items-center py-4 px-4 border border-transparent text-lg font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)]"
            >
              {loading ? 'Processing...' : user ? 'Place Order' : 'Login to Place Order'}
            </button>
          </form>
        </div>
        
        <div className="w-full lg:w-96">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 sticky top-24">
            <h2 className="text-xl font-semibold mb-6">Order Items</h2>
            
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.product._id} className="flex items-center gap-4 text-sm">
                  <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded object-cover" />
                  <div className="flex-grow">
                    <p className="font-medium truncate">{item.product.name}</p>
                    <p className="text-gray-400">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/10 pt-4 text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t border-white/10 mt-4 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-indigo-400">${getCartTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
