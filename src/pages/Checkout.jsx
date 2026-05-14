import { useState } from 'react';
import { CreditCard, Banknote, MapPin, Truck, ChevronRight } from 'lucide-react';

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState('online');

  return (
    <div className="pt-28 pb-20 min-h-screen bg-gray-50 dark:bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Checkout</h1>
          <div className="flex items-center text-sm text-gray-500 gap-2">
            <span>Cart</span> <ChevronRight className="w-4 h-4" /> 
            <span className="font-medium text-brand-dark dark:text-white">Shipping & Payment</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Shipping Info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-green" /> Shipping Address
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Company Name (Optional)</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Postal Code</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5 text-brand-green" /> Delivery Method
              </h2>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 border border-brand-green bg-brand-green/5 rounded-xl cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" defaultChecked className="w-4 h-4 text-brand-green" />
                    <div>
                      <p className="font-medium">Standard Delivery</p>
                      <p className="text-sm text-gray-500">5-7 Business Days</p>
                    </div>
                  </div>
                  <span className="font-medium">Free</span>
                </label>
                <label className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 hover:border-brand-green dark:hover:border-brand-green rounded-xl cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" className="w-4 h-4 text-brand-green" />
                    <div>
                      <p className="font-medium">Express Delivery</p>
                      <p className="text-sm text-gray-500">2-3 Business Days</p>
                    </div>
                  </div>
                  <span className="font-medium">$15.00</span>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-brand-green" /> Payment Method
              </h2>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <button 
                  onClick={() => setPaymentMethod('online')}
                  className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all ${
                    paymentMethod === 'online' ? 'border-brand-green bg-brand-green/5' : 'border-gray-200 dark:border-gray-700 hover:border-brand-green/50'
                  }`}
                >
                  <CreditCard className={`w-8 h-8 ${paymentMethod === 'online' ? 'text-brand-green' : 'text-gray-400'}`} />
                  <span className="font-medium">Online Payment</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all ${
                    paymentMethod === 'cod' ? 'border-brand-green bg-brand-green/5' : 'border-gray-200 dark:border-gray-700 hover:border-brand-green/50'
                  }`}
                >
                  <Banknote className={`w-8 h-8 ${paymentMethod === 'cod' ? 'text-brand-green' : 'text-gray-400'}`} />
                  <span className="font-medium">Cash on Delivery</span>
                </button>
              </div>

              {paymentMethod === 'online' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Card Number</label>
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">CVC</label>
                      <input type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-green" />
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Column - Order Summary */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 sticky top-28">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {/* Mock Cart Items */}
                <div className="flex gap-4 items-center">
                  <img src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="cup" className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">Classic White Cup</h4>
                    <p className="text-xs text-gray-500">12oz • Qty: 1000</p>
                  </div>
                  <p className="font-semibold">$150.00</p>
                </div>
                <div className="flex gap-4 items-center">
                  <img src="https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="cup" className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">Kraft Double Wall</h4>
                    <p className="text-xs text-gray-500">8oz • Qty: 1000</p>
                  </div>
                  <p className="font-semibold">$250.00</p>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>$400.00</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Tax (10%)</span>
                  <span>$40.00</span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>$440.00</span>
                </div>
              </div>

              <button className="w-full py-4 bg-brand-green hover:bg-brand-green-light text-white rounded-xl font-bold transition-all shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2">
                Place Order
              </button>
              
              <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
                🔒 Secure, encrypted checkout
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
