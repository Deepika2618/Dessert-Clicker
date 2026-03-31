/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, DollarSign, TrendingUp, Sparkles } from 'lucide-react';

interface Dessert {
  name: string;
  price: number;
  startProductionAmount: number;
  imageUrl: string;
}

const DESSERTS: Dessert[] = [
  { name: 'Cupcake', price: 5, startProductionAmount: 0, imageUrl: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80' },
  { name: 'Donut', price: 10, startProductionAmount: 5, imageUrl: 'https://images.unsplash.com/photo-1533910534207-90f258289957?auto=format&fit=crop&w=600&q=80' },
  { name: 'Eclair', price: 15, startProductionAmount: 20, imageUrl: 'https://images.unsplash.com/photo-1621236304845-b21a855816f1?auto=format&fit=crop&w=600&q=80' },
  { name: 'Froyo', price: 30, startProductionAmount: 50, imageUrl: 'https://images.unsplash.com/photo-1560008511-11c63416e52d?auto=format&fit=crop&w=600&q=80' },
  { name: 'Gingerbread', price: 50, startProductionAmount: 100, imageUrl: 'https://images.unsplash.com/photo-1512223784200-a74737c04baf?auto=format&fit=crop&w=600&q=80' },
  { name: 'Honeycomb', price: 100, startProductionAmount: 200, imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80' },
  { name: 'Ice Cream Sandwich', price: 150, startProductionAmount: 500, imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80' },
  { name: 'Jelly Bean', price: 200, startProductionAmount: 1000, imageUrl: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=600&q=80' },
  { name: 'KitKat', price: 300, startProductionAmount: 2000, imageUrl: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80' },
  { name: 'Lollipop', price: 400, startProductionAmount: 5000, imageUrl: 'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?auto=format&fit=crop&w=600&q=80' },
  { name: 'Marshmallow', price: 500, startProductionAmount: 10000, imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80' },
  { name: 'Nougat', price: 1000, startProductionAmount: 20000, imageUrl: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80' },
  { name: 'Oreo', price: 2000, startProductionAmount: 50000, imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80' },
];

export default function App() {
  const [revenue, setRevenue] = useState(0);
  const [dessertsSold, setDessertsSold] = useState(0);
  const [selectedDessert, setSelectedDessert] = useState<Dessert>(DESSERTS[0]);

  const handleBuyDessert = (dessert: Dessert) => {
    setRevenue((prev) => prev + dessert.price);
    setDessertsSold((prev) => prev + 1);
    setSelectedDessert(dessert);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#4A3728] font-sans selection:bg-orange-200">
      {/* Header */}
      <header className="p-6 flex justify-between items-center bg-white border-b border-orange-100 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-xl text-white shadow-lg shadow-orange-200">
            <Sparkles size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#2D1E12]">Dessert Clicker</h1>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-2xl border border-orange-100 flex items-center gap-3 shadow-sm">
            <div className="bg-green-100 p-1.5 rounded-full text-green-600">
              <DollarSign size={18} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 leading-none mb-1">Total Revenue</p>
              <p className="text-lg font-mono font-bold text-green-600 leading-none">${revenue.toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-white px-4 py-2 rounded-2xl border border-orange-100 flex items-center gap-3 shadow-sm">
            <div className="bg-blue-100 p-1.5 rounded-full text-blue-600">
              <ShoppingCart size={18} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 leading-none mb-1">Total Sold</p>
              <p className="text-lg font-mono font-bold text-blue-600 leading-none">{dessertsSold.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: The Clicker (4 columns) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-8 lg:sticky lg:top-32">
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-serif italic text-[#2D1E12]">{selectedDessert.name}</h2>
            <p className="text-orange-500 font-bold flex items-center justify-center gap-1">
              <TrendingUp size={16} />
              Click to purchase for ${selectedDessert.price}
            </p>
          </div>

          <div className="relative group">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-orange-300 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full" />
            
            <AnimatePresence mode="wait">
              <motion.button
                key={selectedDessert.name}
                id="dessert-button"
                onClick={() => handleBuyDessert(selectedDessert)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white cursor-pointer"
              >
                <img
                  src={selectedDessert.imageUrl}
                  alt={selectedDessert.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <span className="text-white font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md">
                    Buy Now!
                  </span>
                </div>
              </motion.button>
            </AnimatePresence>
          </div>

          <div className="w-full bg-white p-4 rounded-3xl border border-orange-100 shadow-sm text-center">
            <p className="text-sm text-gray-500 italic">
              "Select a treat from the menu to change your active dessert!"
            </p>
          </div>
        </div>

        {/* Right Side: Shop List (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-[#2D1E12]">Dessert Menu</h3>
            <span className="text-xs font-mono bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              Available Now
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
            {DESSERTS.map((dessert) => {
              const isSelected = selectedDessert.name === dessert.name;
              
              return (
                <motion.div
                  key={dessert.name}
                  whileHover={{ y: -4 }}
                  className={`p-4 rounded-3xl border transition-all duration-300 flex flex-col gap-4 cursor-pointer group ${
                    isSelected 
                      ? 'bg-orange-50 border-orange-300 shadow-md ring-2 ring-orange-200' 
                      : 'bg-white border-gray-100 hover:border-orange-200 hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedDessert(dessert)}
                >
                  <div className="relative h-32 rounded-2xl overflow-hidden border-2 border-white shadow-sm">
                    <img
                      src={dessert.imageUrl}
                      alt={dessert.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-green-600 shadow-sm">
                      ${dessert.price}
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-grow">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-[#2D1E12] group-hover:text-orange-600 transition-colors">
                        {dessert.name}
                      </h4>
                      {isSelected && (
                        <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full uppercase font-black">
                          Selected
                        </span>
                      )}
                    </div>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBuyDessert(dessert);
                      }}
                      className={`mt-3 w-full py-2 rounded-xl font-bold text-sm transition-all ${
                        isSelected
                          ? 'bg-orange-500 text-white shadow-lg shadow-orange-200 hover:bg-orange-600'
                          : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                      }`}
                    >
                      Buy 1
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="mt-12 p-8 text-center border-t border-orange-100 bg-white/50">
        <p className="text-sm text-gray-400">
          Built with love for dessert lovers everywhere.
        </p>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #FED7AA;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #FDBA74;
        }
      `}</style>
    </div>
  );
}
