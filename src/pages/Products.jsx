import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Filter, Coffee, IceCream, CupSoda, Droplet } from 'lucide-react';
import cupPlasticFree from '../assets/products/product_plastic_free_1778731300508.png';
import cupCustom from '../assets/products/product_custom_solutions_1778731520171.png';
import tubIceCream from '../assets/products/product_ice_cream_tub_1778731546391.png';
import cupKraft from '../assets/products/product_kraft_cup_1778731637269.png';
import heroMain from '../assets/products/hero_main_cup_1778731244308.png';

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
    name: 'Standard White Paper Cup',
    category: 'coffee',
    price: 0.15,
    sizes: ['110ml', '150ml', '210ml', '250ml', '300ml'],
    image: cupPlasticFree,
    minOrder: 10000,
    colors: ['White', 'Kraft']
  },
  {
    id: 2,
    name: 'Kraft Double Wall Cup',
    category: 'coffee',
    price: 0.25,
    sizes: ['110ml', '150ml', '210ml', '250ml', '300ml'],
    image: cupKraft,
    minOrder: 5000,
    colors: ['Kraft', 'Black', 'Green']
  },
  {
    id: 3,
    name: 'Clear PLA Eco Cup',
    category: 'juice',
    price: 0.18,
    sizes: ['210ml', '250ml', '300ml'],
    image: cupCustom,
    minOrder: 10000,
    colors: ['Clear']
  },
  {
    id: 4,
    name: 'Eco Paper Ice Cream Tub',
    category: 'icecream',
    price: 0.22,
    sizes: ['110ml', '150ml', '210ml'],
    image: tubIceCream,
    minOrder: 5000,
    colors: ['White', 'Kraft']
  },
  {
    id: 5,
    name: 'Matte Black Premium Cup',
    category: 'coffee',
    price: 0.30,
    sizes: ['210ml', '250ml', '300ml'],
    image: heroMain,
    minOrder: 5000,
    colors: ['Black']
  },
  {
    id: 6,
    name: 'Custom Logo Print Cup',
    category: 'custom',
    price: 0.35,
    sizes: ['110ml', '150ml', '210ml', '250ml', '300ml'],
    image: cupCustom,
    minOrder: 20000,
    colors: ['Custom', 'White', 'Kraft']
  }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [quantities, setQuantities] = useState({});
  const [selectedSizes, setSelectedSizes] = useState({});
  const [customPrinting, setCustomPrinting] = useState({});

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleQuantityChange = (id, val) => {
    setQuantities(prev => ({...prev, [id]: val}));
  };

  const handleSizeSelect = (id, size) => {
    setSelectedSizes(prev => ({...prev, [id]: size}));
  };

  const handleCustomPrintToggle = (id) => {
    setCustomPrinting(prev => ({...prev, [id]: !prev[id]}));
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
                
                <div className="mb-6 space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-3">Select Size:</p>
                    <div className="flex items-end gap-2 h-16 border-b border-gray-100 dark:border-gray-700 pb-2">
                      {product.sizes.map((size, idx) => {
                        const isSelected = selectedSizes[product.id] === size || (!selectedSizes[product.id] && idx === 0);
                        const boxHeight = 32 + (idx * 8); // Visual scaling
                        return (
                          <button 
                            key={size}
                            onClick={() => handleSizeSelect(product.id, size)}
                            style={{ height: `${boxHeight}px` }}
                            className={`flex-1 rounded-t-md text-xs font-bold transition-all flex items-center justify-center ${isSelected ? 'bg-brand-green text-white shadow-md' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {product.colors.map(color => (
                        <span key={color} className="px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-md text-xs font-medium text-gray-600 dark:text-gray-300">
                          {color}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-900 p-3 rounded-lg">
                      <input 
                        type="checkbox" 
                        id={`print-${product.id}`}
                        checked={!!customPrinting[product.id]}
                        onChange={() => handleCustomPrintToggle(product.id)}
                        className="w-4 h-4 text-brand-green bg-white border-gray-300 rounded focus:ring-brand-green cursor-pointer"
                      />
                      <label htmlFor={`print-${product.id}`} className="text-sm text-gray-700 dark:text-gray-300 font-medium cursor-pointer flex-1">
                        Add Custom Printing
                      </label>
                      <span className="text-xs font-bold text-brand-green">+$0.05/ea</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-auto">
                  <div className="flex flex-col gap-1 mb-4">
                    <label className="text-xs text-gray-500 font-medium mb-1">Bulk Quantity</label>
                    <div className="flex gap-2">
                      <select
                        value={quantities[product.id] || product.minOrder}
                        onChange={(e) => handleQuantityChange(product.id, Number(e.target.value))}
                        className="w-1/2 px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-green"
                      >
                        <option value={product.minOrder}>{product.minOrder} (Min)</option>
                        <option value={10000}>10,000 units</option>
                        <option value={50000}>50,000 units</option>
                        <option value={100000}>100,000+ units</option>
                      </select>
                      <input 
                        type="number" 
                        min={product.minOrder}
                        step={100}
                        value={quantities[product.id] || product.minOrder}
                        onChange={(e) => handleQuantityChange(product.id, Number(e.target.value))}
                        className="w-1/2 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green text-sm font-medium"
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
