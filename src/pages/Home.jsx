import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Shield, CreditCard, Wrench, Globe, ArrowRight } from 'lucide-react';
import CarCard from '../components/cars/CarCard';
import { cars, features, businessInfo, testimonials } from '../data/mockData';

const Home = () => {
  const navigate = useNavigate();
  const featuredCars = cars.filter(car => car.featured).slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/cars');
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image / Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop" 
            alt="Luxury Car Display" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-premium-dark via-premium-dark/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-premium-dark via-transparent to-premium-dark/50"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-premium-red/20 border border-premium-red/50 text-premium-red font-semibold text-sm mb-6 uppercase tracking-wider">
              {businessInfo.tagline}
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6">
              Discover Your <br />
              <span className="text-gradient">Dream Vehicle</span>
            </h1>
            <p className="text-lg text-gray-300 mb-10 max-w-xl leading-relaxed">
              Explore our extensive collection of premium auction-verified recondition and brand new cars directly imported from Japan to Bangladesh.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/cars" className="btn-primary flex items-center space-x-2">
                <span>Browse Inventory</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-outline">
                Book a Test Drive
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Search Bar */}
      <section className="relative z-20 -mt-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-6 rounded-2xl flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 w-full">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Condition</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-premium-red transition-colors appearance-none cursor-pointer">
              <option value="">Any Condition</option>
              <option value="recondition">Recondition</option>
              <option value="new">Brand New</option>
            </select>
          </div>
          <div className="flex-1 w-full">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Make</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-premium-red transition-colors appearance-none cursor-pointer">
              <option value="">Any Make</option>
              <option value="toyota">Toyota</option>
              <option value="honda">Honda</option>
              <option value="mazda">Mazda</option>
              <option value="mitsubishi">Mitsubishi</option>
            </select>
          </div>
          <div className="flex-1 w-full">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Budget Range</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-premium-red transition-colors appearance-none cursor-pointer">
              <option value="">Any Price</option>
              <option value="under-30">Under 30 Lac</option>
              <option value="30-50">30 - 50 Lac</option>
              <option value="50-80">50 - 80 Lac</option>
              <option value="above-80">Above 80 Lac</option>
            </select>
          </div>
          <div className="w-full md:w-auto md:mt-6">
            <button onClick={handleSearch} className="w-full md:w-auto bg-premium-red hover:bg-premium-redHover text-white p-4 rounded-lg flex items-center justify-center transition-colors">
              <Search size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-24 bg-premium-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-6">
            <div>
              <span className="text-premium-red font-semibold uppercase tracking-wider text-sm">Premium Selection</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Featured Inventory</h2>
            </div>
            <Link to="/cars" className="hidden md:flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group">
              <span>View All Cars</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link to="/cars" className="btn-outline inline-block">
              View All Cars
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-premium-gray relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-premium-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-premium-red/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-premium-red font-semibold uppercase tracking-wider text-sm">The Noor Trading Difference</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Why Buy From Us</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: features[0].title, desc: features[0].description },
              { icon: CreditCard, title: features[1].title, desc: features[1].description },
              { icon: Wrench, title: features[2].title, desc: features[2].description },
              { icon: Globe, title: features[3].title, desc: features[3].description }
            ].map((feature, idx) => (
              <div key={idx} className="glass-card p-8 rounded-2xl text-center group">
                <div className="w-16 h-16 mx-auto bg-premium-red/10 border border-premium-red/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-premium-red transition-all duration-300">
                  <feature.icon size={28} className="text-premium-red group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-premium-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-premium-red font-semibold uppercase tracking-wider text-sm">Client Experiences</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">What Our Customers Say</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                <div className="flex text-premium-red mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-lg italic mb-8 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-premium-gray rounded-full flex items-center justify-center text-xl font-bold text-white border border-white/20">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-premium-red z-0"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-premium-dark to-transparent z-10 opacity-60"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to Drive Your Dream Car?</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Contact us today to schedule a showroom visit, arrange a test drive, or discuss our flexible financing options.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-white text-premium-red hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-colors text-lg shadow-2xl">
              Contact Us Now
            </Link>
            <a href={`https://wa.me/${businessInfo.phones[0].replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-premium-red font-bold py-4 px-8 rounded-lg transition-colors text-lg flex items-center justify-center space-x-2">
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
