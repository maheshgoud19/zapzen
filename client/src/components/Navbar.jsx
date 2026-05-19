import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User as UserIcon, Search, Heart, Zap } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="fixed w-full z-50 top-0">
      {/* Promo Banner */}
      <div className="bg-[#111] border-b border-white/5 py-1.5 flex justify-center items-center gap-2">
        <Zap className="h-3 w-3 text-neon-purple" />
        <span className="text-[10px] font-bold tracking-widest text-gray-300 uppercase">Free shipping on orders over ₹1999</span>
      </div>
      
      {/* Main Navbar */}
      <nav className="glass border-b border-white/10 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="relative flex items-center justify-center">
                  <span className="text-3xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-neon-blue to-neon-purple">Z</span>
                </div>
                <span className="font-black text-xl tracking-wide text-white uppercase ml-1">
                  ZAPZEN
                </span>
              </Link>
            </div>

            {/* Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-sm font-medium text-white border-b-2 border-neon-purple pb-1">Home</Link>
              <Link to="/shop" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Shop</Link>
              <Link to="/shop" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Collections</Link>
              <Link to="/shop" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">New Arrivals</Link>
              <Link to="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">About Us</Link>
              <Link to="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Blog</Link>
            </div>
            
            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Search className="h-5 w-5" />
              </button>
              
              {user ? (
                <div className="flex items-center gap-3 relative group cursor-pointer text-gray-400 hover:text-white transition-colors">
                  <UserIcon className="h-5 w-5" />
                  <div className="absolute top-full mt-2 right-0 bg-[#111] border border-white/10 rounded-lg p-3 hidden group-hover:block w-32 shadow-xl">
                    <button onClick={handleLogout} className="w-full text-left text-sm text-red-400 hover:text-red-300">Logout</button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="text-gray-400 hover:text-white transition-colors">
                  <UserIcon className="h-5 w-5" />
                </Link>
              )}

              <button className="text-gray-400 hover:text-neon-pink transition-colors">
                <Heart className="h-5 w-5" />
              </button>

              <Link to="/cart" className="relative group">
                <ShoppingBag className="h-5 w-5 text-gray-400 group-hover:text-neon-purple transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-neon-purple text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(176,38,255,0.8)]">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
