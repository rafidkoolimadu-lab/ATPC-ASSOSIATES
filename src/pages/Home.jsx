import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, Printer, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';
import heroMainImg from '../assets/products/hero_main_cup_1778731244308.png';
import heroSecondaryImg from '../assets/products/hero_secondary_cups_1778731265525.png';

const FEATURES = [
  {
    title: 'Eco-Friendly Materials',
    description: '100% biodegradable and compostable paper sourced from sustainable forests.',
    icon: Leaf,
    color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
  },
  {
    title: 'Manufacturing Quality',
    description: 'ISO-certified production lines ensuring defect-free, premium grade paper cups.',
    icon: ShieldCheck,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
  },
  {
    title: 'Custom Printing',
    description: 'Vibrant, food-safe inks to make your brand stand out on every cup.',
    icon: Printer,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
  },
  {
    title: 'Bulk & Fast Delivery',
    description: 'High-volume logistics and express shipping ensuring you never run out of stock.',
    icon: Truck,
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'
  }
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 via-brand-light to-brand-brown-light/20 dark:from-brand-green/5 dark:via-brand-dark dark:to-brand-brown/10 -z-10" />
        
        {/* Abstract Shapes */}
        <div className="absolute top-20 left-[-10%] w-[40%] h-[50%] bg-brand-green/20 blur-[120px] rounded-full -z-10 dark:bg-brand-green/10" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] bg-brand-brown-light/30 blur-[100px] rounded-full -z-10 dark:bg-brand-brown/20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Hero Text */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 text-brand-green font-medium text-sm mb-6 border border-brand-green/20">
                <Leaf className="w-4 h-4" />
                <span>Industrial Paper Cup Manufacturing</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
                Premium Industrial <br className="hidden lg:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-brown">
                  Paper Packaging
                </span> <br/>
                for Global Brands
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg leading-relaxed">
                Global suppliers of premium, sustainable paper packaging. Delivering high-volume, eco-friendly paper cups directly from our state-of-the-art manufacturing facilities to your business.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-green hover:bg-brand-green-light text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-brand-green/30 hover:-translate-y-1">
                  Order Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/customization" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-gray-800 text-brand-dark dark:text-white border border-gray-200 dark:border-gray-700 hover:border-brand-green dark:hover:border-brand-green rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1">
                  Design Your Cup
                </Link>
              </div>
              
              <div className="mt-10 flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 font-medium">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-brand-green" /> 100% Recyclable</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-brand-green" /> Free Shipping</div>
              </div>
            </motion.div>

            {/* Hero Images Grid */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative h-[500px] lg:h-[600px] w-full"
            >
              <div className="absolute top-0 right-0 w-[80%] h-[70%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 z-10">
                <img 
                  src={heroMainImg} 
                  alt="Paper Cup Manufacturing" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-10 left-0 w-[60%] h-[60%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 z-20">
                <img 
                  src={heroSecondaryImg} 
                  alt="Kraft Paper Cups Stack" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-[-5%] bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl z-30 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-full">
                    <span className="text-xl">⭐</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">4.9/5</p>
                    <p className="text-xs text-gray-500">From 2000+ Reviews</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose EcoSip?</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              We combine sustainable practices with premium manufacturing to deliver cups that are good for your business and great for the planet.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-300 shadow-sm hover:shadow-xl group"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${feature.color}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-green/90 dark:bg-brand-green/20 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay opacity-30 z-0"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to upgrade your packaging?</h2>
          <p className="text-xl mb-10 text-white/90">Join thousands of businesses that trust EcoSip for their daily cup needs.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/products" className="px-8 py-4 bg-white text-brand-green hover:bg-gray-100 rounded-xl font-bold transition-colors shadow-lg">
              View All Products
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-xl font-bold transition-colors">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
