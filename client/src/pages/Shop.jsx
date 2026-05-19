import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Search, Heart, Star, ChevronDown } from 'lucide-react';

const categories = [
  'All Products', 'Shoes', 'T-Shirts', 'Trousers', 'Baggy Pants', 
  'Straight Fit', 'Converse', 'Rings', 'Accessories'
];

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, [search]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`/api/products${search ? `?search=${search}` : ''}`);
      if(res.data.length > 0) {
        setProducts(res.data);
      } else {
        throw new Error('No data');
      }
    } catch (err) {
      setProducts([
        { _id: '1', name: 'Zapzen Classic Converse', price: 2799, category: 'Shoes', image: 'https://images.unsplash.com/photo-1552346154-21d32810baa3?w=600&q=80', badge: 'NEW', rating: 4.8, reviews: 87 },
        { _id: '2', name: 'Zapzen Glitch Tee', price: 1499, category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', rating: 4.5, reviews: 96 },
        { _id: '3', name: 'Zapzen Baggy Cargo', price: 2499, category: 'Trousers', image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=600&q=80', badge: 'BEST SELLER', rating: 4.9, reviews: 74 },
        { _id: '4', name: 'Zapzen Straight Fit Denim', price: 2299, category: 'Trousers', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80', rating: 4.7, reviews: 64 },
        { _id: '5', name: 'Zapzen Shadow Tee', price: 1599, category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', rating: 4.9, reviews: 88 },
        { _id: '6', name: 'Zapzen Parachute Pants', price: 2799, category: 'Trousers', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', rating: 4.6, reviews: 71 },
        { _id: '7', name: 'Zapzen High Top', price: 2999, category: 'Shoes', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', badge: 'NEW', rating: 4.8, reviews: 128 },
        { _id: '8', name: 'Zapzen Blade Ring', price: 699, category: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b254a4?w=600&q=80', badge: 'NEW', rating: 4.8, reviews: 112 },
        { _id: '9', name: 'Zapzen Street Bag', price: 1799, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', rating: 4.7, reviews: 53 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      
      {/* Header Banner */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 relative overflow-hidden flex items-center justify-between">
          <div className="relative z-10">
            <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">All Products</h1>
            <div className="text-gray-400 text-sm font-medium flex items-center gap-2">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>{'>'}</span>
              <span className="text-gray-400">Shop</span>
              <span>{'>'}</span>
              <span className="text-neon-purple">All Products</span>
            </div>
          </div>
          <div className="absolute right-10 opacity-30 z-0">
            <div className="w-[300px] h-[300px] bg-neon-purple/20 blur-[100px] rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-bold tracking-widest text-sm uppercase">Filters</h3>
            <button className="text-gray-500 text-xs hover:text-white transition-colors">Reset</button>
          </div>

          <div className="space-y-8">
            {/* Categories */}
            <div>
              <h4 className="text-white text-sm font-bold flex justify-between items-center mb-4 cursor-pointer">
                CATEGORIES <ChevronDown className="w-4 h-4" />
              </h4>
              <ul className="space-y-3">
                {categories.map((cat, i) => (
                  <li key={i} className={`text-sm cursor-pointer hover:text-white transition-colors ${cat === 'All Products' ? 'text-white border-l-2 border-neon-purple pl-2 -ml-[2px]' : 'text-gray-400'}`}>
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Size */}
            <div className="pt-6 border-t border-white/5">
              <h4 className="text-white text-sm font-bold flex justify-between items-center mb-4 cursor-pointer">
                SIZE <ChevronDown className="w-4 h-4" />
              </h4>
              <div className="flex flex-wrap gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <button key={size} className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-xs text-gray-400 hover:text-white hover:border-neon-purple transition-all">
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="pt-6 border-t border-white/5">
              <h4 className="text-white text-sm font-bold flex justify-between items-center mb-4 cursor-pointer">
                PRICE RANGE <ChevronDown className="w-4 h-4" />
              </h4>
              <div className="h-1 w-full bg-white/10 rounded relative mb-4">
                <div className="absolute left-0 w-full h-full bg-neon-purple rounded"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-neon-purple rounded-full shadow-[0_0_10px_rgba(176,38,255,0.8)] border-2 border-black"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-neon-purple rounded-full shadow-[0_0_10px_rgba(176,38,255,0.8)] border-2 border-black"></div>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>₹499</span>
                <span>₹4999</span>
              </div>
            </div>
            
            {/* Color */}
            <div className="pt-6 border-t border-white/5">
              <h4 className="text-white text-sm font-bold flex justify-between items-center mb-4 cursor-pointer">
                COLOR <ChevronDown className="w-4 h-4" />
              </h4>
              <div className="flex flex-wrap gap-3">
                {['#000000', '#ffffff', '#4b5563', '#b026ff', '#f59e0b', '#2563eb'].map((color, i) => (
                  <div key={i} className={`w-6 h-6 rounded-full cursor-pointer border ${color === '#000000' ? 'border-white/30' : 'border-transparent'} shadow-md`} style={{ backgroundColor: color }}></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-400 text-sm">Showing 1-12 of 48 products</p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              Sort by: <span className="text-white cursor-pointer flex items-center gap-1">Featured <ChevronDown className="w-4 h-4" /></span>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-purple"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map(product => (
                <Link to={`/product/${product._id}`} key={product._id} className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden group neon-border flex flex-col cursor-pointer relative">
                  <button className="absolute top-3 right-3 z-10 text-gray-400 hover:text-neon-pink transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  {product.badge && (
                    <div className="absolute top-3 left-3 z-10 text-[10px] font-bold text-white bg-neon-purple px-2 py-1 rounded tracking-widest">
                      {product.badge}
                    </div>
                  )}
                  <div className="relative h-64 bg-[#111] overflow-hidden flex items-center justify-center p-4">
                    <img src={product.image} alt={product.name} className="max-h-full object-contain mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-all duration-500" />
                  </div>
                  <div className="p-4 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-white font-medium text-sm leading-tight mb-2 group-hover:text-neon-purple transition-colors">{product.name}</h3>
                      <p className="text-white font-bold">₹{product.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex items-center gap-1 mt-3">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
