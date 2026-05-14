import { motion } from 'framer-motion';
import { Target, Shield, Recycle, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-white dark:bg-[#121212]">
      
      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              Founded with a vision to eliminate single-use plastic waste, EcoSip Cups began as a small initiative by packaging experts who wanted to make a difference. Today, we are a leading manufacturer of premium, sustainable paper cups serving businesses worldwide.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              We believe that eco-friendly doesn't mean compromising on quality. Our state-of-the-art facilities ensure that every cup that leaves our factory is durable, leak-proof, and beautifully printed.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1589311634594-80252b5cbddc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Paper Cup Manufacturing" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gray-50 dark:bg-gray-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission & Values</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              To provide the food & beverage industry with sustainable packaging solutions that protect both their brand image and our planet's future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Recycle, title: 'Sustainability', desc: '100% recyclable and compostable materials in all our products.' },
              { icon: Shield, title: 'Quality First', desc: 'Rigorous testing to ensure leak-proof and heat-resistant cups.' },
              { icon: Target, title: 'Innovation', desc: 'Constantly researching new eco-friendly coatings and materials.' },
              { icon: Award, title: 'Excellence', desc: 'ISO certified manufacturing processes and quality control.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm text-center">
                <div className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Images */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl font-bold mb-12 text-center">Inside Our Facilities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <img src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Factory" className="w-full h-64 object-cover rounded-xl" />
          <img src="https://images.unsplash.com/photo-1621252179027-94459d278660?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Warehouse" className="w-full h-64 object-cover rounded-xl" />
          <img src="https://images.unsplash.com/photo-1587293852726-59114f7b6072?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Quality Control" className="w-full h-64 object-cover rounded-xl md:col-span-1 col-span-2" />
        </div>
      </section>
      
    </div>
  );
}
