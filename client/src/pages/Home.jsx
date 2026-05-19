import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Truck, Shield, RefreshCw, Star, Heart, ChevronRight } from 'lucide-react';

const categories = [
  { name: 'SHOES', count: '12 ITEMS', image: 'https://images.unsplash.com/photo-1552346154-21d32810baa3?w=400&q=80' },
  { name: 'T-SHIRTS', count: '28 ITEMS', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80' },
  { name: 'TROUSERS', count: '18 ITEMS', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80' },
  { name: 'BAGGY PANTS', count: '22 ITEMS', image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=400&q=80' },
  { name: 'STRAIGHT FIT', count: '16 ITEMS', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80' },
  { name: 'CONVERSE', count: '10 ITEMS', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80' },
  { name: 'RINGS', count: '24 ITEMS', image: 'https://images.unsplash.com/photo-1605100804763-247f67b254a4?w=400&q=80' },
];

const featuredProducts = [
  { _id: '1', name: 'Zapzen High Top', price: 2999, reviews: 128, rating: 4.8, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80' },
  { _id: '2', name: 'Zapzen Glitch Tee', price: 1499, reviews: 96, rating: 4.5, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80' },
  { _id: '3', name: 'Zapzen Baggy Cargo', price: 2499, reviews: 74, rating: 4.9, image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=600&q=80' },
  { _id: '4', name: 'Zapzen Straight Fit Denim', price: 2299, reviews: 64, rating: 4.7, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80' },
  { _id: '5', name: 'Zapzen Classic Converse', price: 2799, reviews: 87, rating: 4.6, image: 'https://images.unsplash.com/photo-1552346154-21d32810baa3?w=600&q=80' },
  { _id: '6', name: 'Zapzen Blade Ring', price: 699, reviews: 112, rating: 4.8, image: 'https://images.unsplash.com/photo-1605100804763-247f67b254a4?w=600&q=80' }
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background relative pt-24 pb-12">
      
      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 relative">
        <div className="relative rounded-[2rem] overflow-hidden bg-[#0a0a0a] border border-white/5 h-[500px] flex items-center">
          {/* Background image / graphics */}
          <div className="absolute inset-0 z-0">
            <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-30">
              <Zap className="w-[400px] h-[400px] text-neon-purple blur-sm" />
            </div>
            <img 
              src="https://images.unsplash.com/photo-1550614000-4b95d4ed688c?w=1200&q=80" 
              alt="Model" 
              className="absolute right-0 bottom-0 h-[110%] object-cover object-left-bottom opacity-50 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent"></div>
          </div>
          
          <div className="relative z-10 pl-12 md:pl-20 max-w-2xl">
            <div className="inline-block px-3 py-1 bg-neon-purple/20 text-neon-purple text-xs font-bold tracking-widest rounded mb-4">
              STREETWEAR REDEFINED
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white mb-2">
              ZAPZEN
            </h1>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-6">
              OUTFITS
            </h1>
            <p className="text-gray-300 text-lg mb-8 font-medium">
              Wear the vibe. Live the street.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/shop" className="flex items-center gap-2 px-8 py-3.5 bg-neon-purple text-white font-bold rounded hover:bg-opacity-90 glow-button uppercase tracking-wider text-sm transition-all">
                Shop Now <Zap className="h-4 w-4 fill-white" />
              </Link>
              <Link to="/shop" className="px-8 py-3.5 border border-white/20 text-white font-bold rounded hover:bg-white/10 uppercase tracking-wider text-sm transition-all">
                Explore Collections
              </Link>
            </div>
          </div>

          <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8 z-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-black/50 backdrop-blur">
                <Truck className="w-5 h-5 text-gray-300" />
              </div>
              <span className="text-sm font-medium text-gray-300">Free<br/>Shipping</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-black/50 backdrop-blur">
                <Shield className="w-5 h-5 text-gray-300" />
              </div>
              <span className="text-sm font-medium text-gray-300">Secure<br/>Payment</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-black/50 backdrop-blur">
                <RefreshCw className="w-5 h-5 text-gray-300" />
              </div>
              <span className="text-sm font-medium text-gray-300">Easy<br/>Returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 overflow-hidden">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {categories.map((cat, i) => (
            <Link to="/shop" key={i} className="min-w-[180px] h-[220px] rounded-2xl bg-[#111] border border-white/5 relative overflow-hidden group flex-shrink-0 snap-center neon-border cursor-pointer">
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-[70%] object-cover opacity-60 mix-blend-luminosity group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
              <div className="absolute bottom-4 left-0 w-full text-center">
                <h3 className="text-white font-bold tracking-wider mb-1">{cat.name}</h3>
                <p className="text-gray-500 text-xs font-medium">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="w-12 h-1 bg-neon-purple mb-4"></div>
            <h2 className="text-2xl font-black text-white tracking-widest uppercase">Featured Products</h2>
          </div>
          <Link to="/shop" className="text-neon-purple text-sm font-bold tracking-widest uppercase flex items-center gap-1 hover:text-white transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredProducts.map((product) => (
            <Link to={`/product/${product._id}`} key={product._id} className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden group neon-border flex flex-col cursor-pointer relative">
              <button className="absolute top-3 right-3 z-10 text-gray-400 hover:text-neon-pink transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <div className="relative h-48 bg-[#111] overflow-hidden flex items-center justify-center p-4">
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
      </section>

      {/* Features Banner */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="glass-card rounded-2xl border border-white/5 p-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-neon-purple/10 border border-neon-purple/30 flex items-center justify-center rounded-lg">
              <Zap className="w-6 h-6 text-neon-purple" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">PREMIUM QUALITY</h4>
              <p className="text-gray-500 text-xs mt-1">Top quality materials for maximum comfort.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center rounded-lg">
              <Shield className="w-6 h-6 text-neon-blue" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">STREET APPROVED</h4>
              <p className="text-gray-500 text-xs mt-1">Designed for the streets. Loved by the culture.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-neon-purple/10 border border-neon-purple/30 flex items-center justify-center rounded-lg">
              <Shield className="w-6 h-6 text-neon-purple" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">SECURE PAYMENTS</h4>
              <p className="text-gray-500 text-xs mt-1">100% secure payments with trusted partners.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center rounded-lg">
              <RefreshCw className="w-6 h-6 text-neon-blue" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">EASY RETURNS</h4>
              <p className="text-gray-500 text-xs mt-1">Hassle free returns within 7 days.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
