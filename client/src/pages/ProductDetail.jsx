import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Heart, Star, ChevronLeft, ChevronRight, Zap, Truck, Shield, RefreshCw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('8');
  const [selectedColor, setSelectedColor] = useState('Black');

  // Dummy product based on ID
  const product = {
    _id: id,
    name: 'Zapzen High Top Converse',
    price: 2999,
    originalPrice: 4499,
    discount: '33% OFF',
    rating: 4.8,
    reviews: 128,
    description: 'Classic converse style reimagined with the Zapzen edge. Built for the streets. Made to stand out.',
    category: 'Shoes',
    badge: 'BESTSELLER',
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810baa3?w=800&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80',
    ]
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-gray-400 text-sm font-medium flex items-center gap-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>{'>'}</span>
            <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
            <span>{'>'}</span>
            <Link to="/shop" className="hover:text-white transition-colors">{product.category}</Link>
            <span>{'>'}</span>
            <span className="text-neon-purple">{product.name}</span>
          </div>
          <Link to="/shop" className="text-white text-sm font-bold tracking-widest flex items-center gap-2 hover:text-neon-purple transition-colors border border-white/10 px-4 py-2 rounded-full">
            <ChevronLeft className="w-4 h-4" /> Back to Shoes
          </Link>
        </div>

        {/* Product Details Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* Images */}
          <div className="flex gap-4">
            <div className="flex flex-col gap-4 w-20">
              {product.images.map((img, i) => (
                <div key={i} className={`w-20 h-20 bg-[#111] border rounded-lg cursor-pointer flex items-center justify-center p-2 ${i === 0 ? 'border-neon-purple' : 'border-white/5'}`}>
                  <img src={img} alt="Thumbnail" className="max-h-full object-contain" />
                </div>
              ))}
            </div>
            <div className="flex-grow bg-[#0a0a0a] rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center min-h-[500px]">
              <button className="absolute top-4 right-4 z-10 text-gray-400 hover:text-neon-pink transition-colors">
                <Heart className="w-6 h-6" />
              </button>
              <div className="absolute inset-0 bg-radial-purple opacity-30"></div>
              <img src={product.images[0]} alt={product.name} className="relative z-10 w-full max-w-md object-contain mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 scale-110" />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            {product.badge && (
              <div className="inline-block px-3 py-1 bg-neon-purple/20 border border-neon-purple/30 text-neon-purple text-xs font-bold tracking-widest rounded mb-4 self-start">
                <Star className="w-3 h-3 inline mr-1 -mt-0.5" /> {product.badge}
              </div>
            )}
            
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              </div>
              <span className="text-white font-bold">{product.rating}</span>
              <span className="text-gray-400 text-sm">({product.reviews} reviews)</span>
            </div>

            <div className="flex items-end gap-4 mb-6">
              <span className="text-4xl font-bold text-neon-purple">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="text-xl text-gray-500 line-through mb-1">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              <span className="text-sm font-bold text-neon-blue bg-neon-blue/10 px-2 py-1 rounded mb-1">{product.discount}</span>
            </div>

            <p className="text-gray-400 text-sm mb-8 max-w-lg leading-relaxed">
              {product.description}
            </p>

            {/* Selectors */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-bold text-sm">Color: <span className="text-gray-400 font-normal">{selectedColor}</span></span>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setSelectedColor('Black')} className={`w-8 h-8 rounded-full bg-black border-2 ${selectedColor === 'Black' ? 'border-neon-purple' : 'border-white/20'} shadow-md`}></button>
                <button onClick={() => setSelectedColor('White')} className={`w-8 h-8 rounded-full bg-white border-2 ${selectedColor === 'White' ? 'border-neon-purple' : 'border-transparent'} shadow-md`}></button>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-white font-bold text-sm">Size:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['6', '7', '8', '9', '10', '11', '12'].map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded border flex items-center justify-center text-sm transition-all ${selectedSize === size ? 'border-neon-purple bg-neon-purple/20 text-neon-purple font-bold' : 'border-white/10 text-gray-400 hover:text-white hover:border-white/30'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button className="text-neon-purple text-xs font-bold mt-3 flex items-center gap-1 hover:text-white transition-colors">
                 Size Chart
              </button>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button onClick={() => addToCart(product)} className="flex-1 py-4 bg-neon-purple text-white font-bold rounded hover:bg-opacity-90 glow-button flex items-center justify-center gap-2 uppercase tracking-wider transition-all">
                Add to Cart
              </button>
              <button className="flex-1 py-4 border border-white/20 text-white font-bold rounded hover:bg-white/10 flex items-center justify-center gap-2 uppercase tracking-wider transition-all">
                Buy It Now <Zap className="w-4 h-4 text-neon-purple" />
              </button>
            </div>
            
            {/* Features below buttons */}
            <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-3 gap-4">
               <div className="flex flex-col gap-2">
                 <Truck className="w-5 h-5 text-gray-400" />
                 <span className="text-white text-xs font-bold">Free Shipping</span>
                 <span className="text-gray-500 text-[10px]">On orders over ₹1999</span>
               </div>
               <div className="flex flex-col gap-2">
                 <Shield className="w-5 h-5 text-gray-400" />
                 <span className="text-white text-xs font-bold">Secure Payment</span>
                 <span className="text-gray-500 text-[10px]">100% secure checkout</span>
               </div>
               <div className="flex flex-col gap-2">
                 <RefreshCw className="w-5 h-5 text-gray-400" />
                 <span className="text-white text-xs font-bold">Easy Returns</span>
                 <span className="text-gray-500 text-[10px]">Hassle free returns</span>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
