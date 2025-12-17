import React from 'react';
import { ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-mav-dark text-white">
      {/* Final CTA Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            See how everything works <br />
            <span className="text-mav-accent">inside one system</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <button className="flex items-center px-8 py-3.5 bg-mav-primary text-white rounded-md text-lg font-bold hover:bg-blue-900 transition-colors">
              Schedule a demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Standard Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-end">
                   <div className="text-white font-bold text-2xl leading-none">M</div>
                   <div className="h-1.5 w-1.5 bg-mav-accent rounded-full mb-1 ml-0.5"></div>
                   <div className="h-3 w-1 bg-mav-accent rounded-full mb-0 ml-0.5 transform -rotate-12"></div>
              </div>
              <span className="font-bold text-xl tracking-tight">MAV</span>
            </div>
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} MAV Consulting Group. <br/>All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;