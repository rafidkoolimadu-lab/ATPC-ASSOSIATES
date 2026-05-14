import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Sparkles, Palette, Store, Briefcase, Coffee } from 'lucide-react';

const COLORS = [
  { name: 'Classic White', hex: '#FFFFFF' },
  { name: 'Eco Brown', hex: '#D2B48C' },
  { name: 'Brand Green', hex: '#2F5233' },
  { name: 'Midnight Black', hex: '#1A1A1A' },
  { name: 'Ocean Blue', hex: '#2B65EC' },
  { name: 'Sunset Orange', hex: '#FF7F50' },
];

const BUSINESS_TYPES = [
  { id: 'b2b', name: 'B2B Wholesale', icon: Store },
  { id: 'corporate', name: 'Corporate Event', icon: Briefcase },
  { id: 'retail', name: 'Retail Chains', icon: Store },
];

export default function Customization() {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [businessType, setBusinessType] = useState('b2b');
  const [logoUploaded, setLogoUploaded] = useState(false);

  // Mock AI Suggestions
  const getSuggestions = () => {
    switch (businessType) {
      case 'b2b':
        return ['Standard White/Kraft base', 'High-contrast logo placement', 'Standard eco-finish for bulk savings'];
      case 'corporate':
        return ['Sleek monochrome', 'Prominent centered logo', 'Premium matte finish for corporate feel'];
      case 'retail':
        return ['Vibrant contrast colors', 'Full wrap pattern', 'Double-wall insulation recommended'];
      default:
        return ['Standard recommendations'];
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-gray-50 dark:bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Design Your Custom Cup</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Personalize your cups with our interactive visualizer and let our smart AI suggest the best styles for your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Visualizer Preview */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden">
            <div className="absolute top-4 left-4 bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Live Preview
            </div>
            
            {/* Cup Mockup */}
            <motion.div 
              className="relative w-64 h-80 transition-colors duration-500 rounded-b-3xl rounded-t-lg shadow-2xl flex items-center justify-center border-t-8 border-gray-200 dark:border-gray-700"
              style={{ backgroundColor: selectedColor.hex }}
              animate={{ rotateY: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              {/* Cup Lid Mockup */}
              <div className="absolute -top-6 w-72 h-6 bg-white dark:bg-gray-200 rounded-t-xl shadow-md border-b border-gray-300"></div>

              {/* Logo Overlay */}
              {logoUploaded ? (
                <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-dashed border-white/50 shadow-inner">
                  <span className="text-white font-bold text-xl drop-shadow-md">YOUR<br/>LOGO</span>
                </div>
              ) : (
                <div className="text-black/20 dark:text-white/20 text-center text-sm font-medium">
                  Logo Area
                </div>
              )}
            </motion.div>
            
            <p className="mt-8 text-sm text-gray-500">Color: {selectedColor.name}</p>
          </div>

          {/* Controls */}
          <div className="space-y-8">
            
            {/* Color Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Palette className="w-5 h-5 text-brand-green" /> Choose Base Color
              </h3>
              <div className="flex flex-wrap gap-4">
                {COLORS.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-full border-2 transition-transform hover:scale-110 ${
                      selectedColor.name === color.name ? 'border-brand-green scale-110' : 'border-gray-200 dark:border-gray-700'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Logo Upload */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-brand-green" /> Upload Logo
              </h3>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer" onClick={() => setLogoUploaded(!logoUploaded)}>
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                  {logoUploaded ? 'Logo Uploaded! Click to remove.' : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-gray-500 mt-1">SVG, PNG, JPG (max. 5MB)</p>
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="bg-gradient-to-br from-brand-green/5 to-brand-brown-light/10 dark:from-brand-green/10 dark:to-transparent rounded-2xl p-6 border border-brand-green/20">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-brand-green">
                <Sparkles className="w-5 h-5" /> Smart AI Suggestions
              </h3>
              
              <div className="mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Select your business type:</p>
                <div className="flex flex-wrap gap-2">
                  {BUSINESS_TYPES.map(type => (
                    <button
                      key={type.id}
                      onClick={() => setBusinessType(type.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                        businessType === type.id 
                          ? 'bg-brand-green text-white' 
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <type.icon className="w-4 h-4" /> {type.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white/50 dark:bg-gray-800/50 p-4 rounded-xl backdrop-blur-sm">
                <ul className="space-y-2">
                  {getSuggestions().map((suggestion, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <Sparkles className="w-4 h-4 text-brand-brown-light shrink-0 mt-0.5" />
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button className="w-full py-4 bg-brand-dark dark:bg-gray-700 text-white hover:bg-brand-green dark:hover:bg-brand-green rounded-xl font-bold transition-all shadow-lg hover:-translate-y-1">
              Request Quote with this Design
            </button>
            
          </div>
        </div>
        
      </div>
    </div>
  );
}
