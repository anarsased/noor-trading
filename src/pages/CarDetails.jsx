import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Calendar, Gauge, Fuel, Cog, MessageCircle, Phone, Info } from 'lucide-react';
import { cars, businessInfo } from '../data/mockData';

const CarDetails = () => {
  const { id } = useParams();
  const car = cars.find(c => c.id === parseInt(id)) || cars[0]; // fallback for demo
  const [activeImage, setActiveImage] = useState(0);

  // Demo multiple images
  const gallery = [
    car.images[0],
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1000&auto=format&fit=crop"
  ];

  if (!car) return <div className="pt-32 text-center text-white">Car not found</div>;

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <Link to="/cars" className="inline-flex items-center space-x-2 text-gray-400 hover:text-premium-red transition-colors mb-6">
        <ArrowLeft size={16} />
        <span>Back to Inventory</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column - Images & Details */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Main Gallery */}
          <div className="space-y-4">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden glass-card relative">
              <img src={gallery[activeImage]} alt={car.model} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4">
                <span className="bg-premium-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  {car.condition}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {gallery.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-premium-red' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Overview */}
          <div className="glass-card p-8 rounded-2xl">
            <h2 className="text-2xl font-display font-bold text-white mb-6 border-b border-white/10 pb-4">Vehicle Overview</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm mb-1 flex items-center space-x-1"><Calendar size={14} /> <span>Year</span></span>
                <span className="text-white font-semibold">{car.year}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm mb-1 flex items-center space-x-1"><Gauge size={14} /> <span>Mileage</span></span>
                <span className="text-white font-semibold">{car.mileage}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm mb-1 flex items-center space-x-1"><Fuel size={14} /> <span>Fuel</span></span>
                <span className="text-white font-semibold">{car.fuelType}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm mb-1 flex items-center space-x-1"><Cog size={14} /> <span>Transmission</span></span>
                <span className="text-white font-semibold">{car.transmission}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm mb-1 flex items-center space-x-1"><Info size={14} /> <span>Engine</span></span>
                <span className="text-white font-semibold">{car.engine}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm mb-1 flex items-center space-x-1"><Info size={14} /> <span>Color</span></span>
                <span className="text-white font-semibold">{car.color}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm mb-1 flex items-center space-x-1"><Info size={14} /> <span>Grade</span></span>
                <span className="text-white font-semibold">{car.grade}</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="glass-card p-8 rounded-2xl">
            <h2 className="text-2xl font-display font-bold text-white mb-6 border-b border-white/10 pb-4">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {car.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-gray-300">
                  <div className="w-6 h-6 rounded-full bg-premium-red/20 flex items-center justify-center text-premium-red shrink-0">
                    <Check size={14} />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* Right Column - Pricing & CTA */}
        <div className="space-y-6">
          
          {/* Price Card */}
          <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-premium-red/10 rounded-full blur-3xl"></div>
            
            <h1 className="text-3xl font-display font-bold text-white mb-2">{car.brand} {car.model}</h1>
            <p className="text-gray-400 mb-6">{car.year} • {car.color}</p>
            
            <div className="text-4xl font-bold text-premium-red mb-8">
              {car.price}
            </div>

            <div className="space-y-4">
              <a 
                href={`https://wa.me/${businessInfo.phones[0].replace(/\D/g, '')}?text=Hi, I'm interested in the ${car.brand} ${car.model} (${car.price}) listed on your website.`}
                target="_blank" rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-lg"
              >
                <MessageCircle size={20} />
                <span>WhatsApp Inquiry</span>
              </a>
              
              <Link to="/contact" className="w-full btn-primary flex items-center justify-center space-x-2">
                <Phone size={20} />
                <span>Book Test Drive</span>
              </Link>
            </div>
          </div>

          {/* EMI Calculator Teaser */}
          <div className="glass-card p-6 rounded-2xl border-l-4 border-l-premium-red">
            <h3 className="font-display font-bold text-white mb-2">Need Financing?</h3>
            <p className="text-gray-400 text-sm mb-4">We offer easy EMI facilities through our partner banks with flexible payment terms up to 5 years.</p>
            <Link to="/finance" className="text-premium-red text-sm font-semibold hover:text-white transition-colors flex items-center">
              Calculate EMI <ArrowLeft size={16} className="ml-1 rotate-180" />
            </Link>
          </div>

          {/* Dealer Info */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h3 className="font-bold text-white mb-4 flex items-center">
              <span className="w-8 h-8 rounded-full bg-premium-red flex items-center justify-center text-xs mr-3">NT</span>
              Noor Trading
            </h3>
            <p className="text-sm text-gray-400 mb-2">{businessInfo.address}</p>
            <p className="text-sm text-gray-400">{businessInfo.openingHours}</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CarDetails;
