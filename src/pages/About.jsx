import React from 'react';
import { businessInfo } from '../data/mockData';

const About = () => {
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">About <span className="text-premium-red">Us</span></h1>
      <div className="glass-card p-8 rounded-2xl">
        <p className="text-gray-300 text-lg leading-relaxed mb-6">{businessInfo.about}</p>
        <p className="text-gray-400">Located at {businessInfo.address}, we have been serving the Sylhet community with top quality vehicles.</p>
      </div>
    </div>
  );
};
export default About;
