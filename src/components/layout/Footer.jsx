import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Globe, Camera, Hash } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Intro */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-green p-2 rounded-xl">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight text-white">EcoSip</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Premium, eco-friendly paper cups designed for modern businesses. Sustainable solutions without compromising on quality or aesthetics.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-green transition-colors">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-green transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-green transition-colors">
                <Hash className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/products" className="hover:text-brand-green transition-colors">Our Products</Link></li>
              <li><Link to="/customization" className="hover:text-brand-green transition-colors">Custom Branding</Link></li>
              <li><Link to="/about" className="hover:text-brand-green transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-green transition-colors">Contact</Link></li>
              <li><Link to="#" className="hover:text-brand-green transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-brand-green shrink-0" />
                <span>Koolimadu, Mavoor (Area)<br/>Kozhikode, Kerala, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-green shrink-0" />
                <span>+91 9539703300, +91 8891329654</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-green shrink-0" />
                <span>atpcassociates@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">Subscribe to receive updates on new products and eco-friendly tips.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-800 text-white text-sm px-4 py-2 rounded-l-lg w-full focus:outline-none focus:ring-1 focus:ring-brand-green"
              />
              <button className="bg-brand-green hover:bg-brand-green-light px-4 py-2 rounded-r-lg transition-colors font-medium text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} EcoSip Cups. All rights reserved.</p>
        </div>
      </div>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919539703300" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
      >
        <Phone className="w-6 h-6" />
      </a>
    </footer>
  );
}
