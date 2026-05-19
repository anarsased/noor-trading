import React from 'react';
import { Link } from 'react-router-dom';
import { Gauge, Fuel, Cog, Info } from 'lucide-react';

const CarCard = ({ car }) => {
  return (
    <div className="glass-card rounded-xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 flex flex-col h-full relative">
      
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
        <span className="bg-premium-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
          {car.condition}
        </span>
        {car.isSold && (
          <span className="bg-white text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
            Sold Out
          </span>
        )}
      </div>

      <div className="absolute top-4 right-4 z-10">
        <span className="bg-black/80 backdrop-blur-md border border-white/10 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
          <span>Grade</span>
          <span className="text-premium-red">{car.grade}</span>
        </span>
      </div>

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-premium-dark to-transparent z-10 opacity-60"></div>
        <img 
          src={car.images[0]} 
          alt={`${car.brand} ${car.model}`} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <h3 className="text-xl font-display font-bold text-white mb-1 group-hover:text-premium-red transition-colors">
            {car.brand} {car.model} {car.year}
          </h3>
          <p className="text-2xl font-bold text-white">{car.price}</p>
        </div>
      </div>

      {/* Specs */}
      <div className="p-5 flex-grow flex flex-col">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-gray-400">
            <Gauge size={16} className="text-premium-red" />
            <span className="text-sm">{car.mileage}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Fuel size={16} className="text-premium-red" />
            <span className="text-sm">{car.fuelType}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Cog size={16} className="text-premium-red" />
            <span className="text-sm">{car.transmission}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Info size={16} className="text-premium-red" />
            <span className="text-sm">{car.engine}</span>
          </div>
        </div>

        <div className="mt-auto">
          <Link 
            to={`/cars/${car.id}`}
            className="w-full block text-center btn-outline group-hover:bg-premium-red group-hover:border-premium-red group-hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
