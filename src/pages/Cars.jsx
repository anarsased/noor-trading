import React, { useState } from 'react';
import { Filter, ChevronDown, Search } from 'lucide-react';
import CarCard from '../components/cars/CarCard';
import { cars } from '../data/mockData';

const Cars = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCondition, setFilterCondition] = useState('All');

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCondition = filterCondition === 'All' || car.condition === filterCondition;
    return matchesSearch && matchesCondition;
  });

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Available <span className="text-premium-red">Inventory</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Browse our collection of premium quality imported vehicles. All cars are thoroughly inspected and auction verified.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Filters Sidebar */}
        <div className="w-full lg:w-1/4">
          <div className="glass-card rounded-2xl p-6 sticky top-28">
            <div className="flex items-center space-x-2 mb-6 border-b border-white/10 pb-4">
              <Filter className="text-premium-red" size={20} />
              <h2 className="text-xl font-display font-bold text-white">Filters</h2>
            </div>

            {/* Search */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Search Make/Model</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="e.g. Toyota Harrier" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-premium-red transition-colors text-sm"
                />
                <Search size={16} className="absolute left-3 top-2.5 text-gray-500" />
              </div>
            </div>

            {/* Condition Filter */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Condition</label>
              <div className="space-y-2">
                {['All', 'Recondition', 'Brand New'].map(cond => (
                  <label key={cond} className="flex items-center space-x-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="condition" 
                      checked={filterCondition === cond}
                      onChange={() => setFilterCondition(cond)}
                      className="form-radio text-premium-red focus:ring-premium-red bg-white/5 border-white/10" 
                    />
                    <span className={`text-sm transition-colors ${filterCondition === cond ? 'text-white font-medium' : 'text-gray-400 group-hover:text-gray-300'}`}>
                      {cond}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range placeholder */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Price Range</label>
              <input type="range" className="w-full accent-premium-red" min="10" max="200" />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>10 Lac</span>
                <span>200+ Lac</span>
              </div>
            </div>
            
            <button 
              onClick={() => {setSearchTerm(''); setFilterCondition('All');}}
              className="w-full py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 transition-colors text-sm"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="w-full lg:w-3/4">
          
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-400 text-sm">Showing <span className="text-white font-bold">{filteredCars.length}</span> vehicles</p>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Sort by:</span>
              <div className="relative">
                <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-1.5 text-white text-sm focus:outline-none focus:border-premium-red appearance-none pr-8">
                  <option>Latest Arrivals</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Mileage: Lowest</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCars.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
              <CarCard className="h-16 w-16 mx-auto text-gray-500 mb-4" />
              <h3 className="text-xl font-display font-bold text-white mb-2">No cars found</h3>
              <p className="text-gray-400">Try adjusting your filters to find what you're looking for.</p>
            </div>
          )}
          
          {/* Pagination Placeholder */}
          {filteredCars.length > 0 && (
            <div className="flex justify-center mt-12">
              <div className="flex space-x-2">
                <button className="w-10 h-10 rounded-lg bg-premium-red text-white font-bold flex items-center justify-center">1</button>
                <button className="w-10 h-10 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center">2</button>
                <button className="w-10 h-10 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center">3</button>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default Cars;
