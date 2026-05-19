import React from 'react';
import { businessInfo } from '../data/mockData';

const Contact = () => {
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Contact <span className="text-premium-red">Us</span></h1>
      <div className="glass-card p-8 rounded-2xl grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Get in Touch</h2>
          <p className="text-gray-400 mb-2">Phone: {businessInfo.phones[0]}</p>
          <p className="text-gray-400 mb-2">Email: {businessInfo.email}</p>
          <p className="text-gray-400">Address: {businessInfo.address}</p>
        </div>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white" />
          <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white" />
          <textarea placeholder="Message" rows="4" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white"></textarea>
          <button className="btn-primary w-full">Send Message</button>
        </form>
      </div>
    </div>
  );
};
export default Contact;
