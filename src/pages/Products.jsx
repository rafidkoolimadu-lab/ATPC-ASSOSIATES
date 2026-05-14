import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Filter, Coffee, IceCream, CupSoda, Droplet } from 'lucide-react';

const CATEGORIES = [
  { id: 'all', name: 'All Products', icon: Filter },
  { id: 'coffee', name: 'Coffee Cups', icon: Coffee },
  { id: 'juice', name: 'Juice Cups', icon: CupSoda },
  { id: 'icecream', name: 'Ice Cream Cups', icon: IceCream },
  { id: 'custom', name: 'Custom Branded', icon: Droplet },
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Classic White Coffee Cup',
    category: 'coffee',
    price: 0.15,
    sizes: ['8oz', '12oz', '16oz'],
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    minOrder: 1000
  },
  {
    id: 2,
    name: 'Kraft Double Wall Cup',
    category: 'coffee',
    price: 0.25,
    sizes: ['8oz', '12oz', '16oz'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    minOrder: 1000
  },
  {
    id: 3,
    name: 'Clear PET Cold Cup',
    category: 'juice',
    price: 0.18,
    sizes: ['12oz', '16oz', '20oz', '24oz'],
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    minOrder: 2000
  },
  {
    id: 4,
    name: 'Eco Ice Cream Tub',
    category: 'icecream',
    price: 0.22,
    sizes: ['4oz', '8oz', '12oz'],
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75bf699?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    minOrder: 1000
  },
  {
    id: 5,
    name: 'Matte Black Premium Cup',
    category: 'coffee',
    price: 0.30,
    sizes: ['12oz', '16oz'],
    image: 'https://images.unsplash.com/photo-1610632380989-680fe40816c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    minOrder: 500
  },
  {
    id: 6,
    name: 'Custom Logo Print Cup',
    category: 'custom',
    price: 0.35,
    sizes: ['8oz', '12oz', '16oz', '20oz'],
    image: 'https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    minOrder: 5000
  }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [quantities, setQuantities] = useState({});

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleQuantityChange = (id, val) => {
    setQuantities(prev => ({...prev, [id]: val}));
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-gray-50 dark:bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Products</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Browse our collection of premium, eco-friendly paper cups. Available in multiple sizes and customizable for your brand.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {CATEGORIES.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-brand-green text-white shadow-lg shadow-brand-green/30'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <category.icon className="w-5 h-5" />
              {category.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 group flex flex-col"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-900">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-brand-green">
                  ${product.price} <span className="text-xs text-gray-500 font-normal">/ea</span>
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Min. Order: {product.minOrder} units</p>
                
                <div className="mb-6">
                  <p className="text-sm font-medium mb-2">Available Sizes:</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <span key={size} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-xs font-medium">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mt-auto">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <label className="text-xs text-gray-500 block mb-1">Quantity</label>
                      <input 
                        type="number" 
                        min={product.minOrder}
                        step={100}
                        value={quantities[product.id] || product.minOrder}
                        onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green text-sm"
                      />
                    </div>
                  </div>
                  
                  <button className="w-full py-3 bg-brand-dark dark:bg-gray-700 text-white hover:bg-brand-green dark:hover:bg-brand-green rounded-xl font-medium transition-colors flex items-center justify-center gap-2 group-hover:shadow-md">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
