import React from 'react';
import { Link } from 'react-router-dom';
import { Car, MapPin, Phone, Mail } from 'lucide-react';

// Inline SVG social icons since lucide-react v1 removed them
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);
import { businessInfo } from '../../data/mockData';

const Footer = () => {
  return (
    <footer className="bg-premium-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Car className="h-8 w-8 text-premium-red" />
              <span className="text-2xl font-display font-bold text-white tracking-wider uppercase">
                Noor<span className="text-premium-red">Trading</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {businessInfo.about}
            </p>
            <p className="text-premium-red font-semibold text-sm">
              {businessInfo.memberId}
            </p>
            <div className="flex space-x-4 pt-2">
              <a href={businessInfo.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-premium-red hover:text-white transition-all">
                <FacebookIcon />
              </a>
              <a href={businessInfo.socials.instagram} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-premium-red hover:text-white transition-all">
                <InstagramIcon />
              </a>
              <a href={businessInfo.socials.youtube} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-premium-red hover:text-white transition-all">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold text-white mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Available Cars', path: '/cars' },
                { name: 'Finance / EMI', path: '/finance' },
                { name: 'Trade-In', path: '/trade-in' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-premium-red transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-display font-semibold text-white mb-6 uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-premium-red shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm leading-relaxed">{businessInfo.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-premium-red shrink-0" size={18} />
                <div className="flex flex-col space-y-1">
                  <a href={`tel:${businessInfo.phones[0]}`} className="text-gray-400 hover:text-white transition-colors text-sm">{businessInfo.phones[0]}</a>
                  <a href={`tel:${businessInfo.phones[1]}`} className="text-gray-400 hover:text-white transition-colors text-sm">{businessInfo.phones[1]}</a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-premium-red shrink-0" size={18} />
                <a href={`mailto:${businessInfo.email}`} className="text-gray-400 hover:text-white transition-colors text-sm">{businessInfo.email}</a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Opening Hours */}
          <div>
            <h3 className="text-lg font-display font-semibold text-white mb-6 uppercase tracking-wider">Opening Hours</h3>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 mb-6">
              <p className="text-gray-300 text-sm">{businessInfo.openingHours}</p>
              <p className="text-gray-500 text-xs mt-2">Friday: Closed</p>
            </div>
            <h3 className="text-sm font-semibold text-white mb-3">Subscribe to Newsletter</h3>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email..." className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-premium-red text-white" />
              <button type="submit" className="bg-premium-red text-white px-4 py-2 rounded-r-lg text-sm hover:bg-premium-redHover transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Noor Trading. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
