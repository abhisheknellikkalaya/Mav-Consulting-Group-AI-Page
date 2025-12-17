import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            {/* Brand Logo mark matching the reference style */}
            <div className="flex items-end">
               <div className="text-mav-primary font-bold text-3xl leading-none">M</div>
               <div className="h-2 w-2 bg-mav-accent rounded-full mb-1 ml-0.5"></div>
               <div className="h-4 w-1 bg-mav-accent rounded-full mb-0 ml-0.5 transform -rotate-12"></div>
            </div>
            <div className="flex flex-col ml-2">
                <span className="font-bold text-base tracking-widest text-mav-dark uppercase leading-none">MAV CONSULTING</span>
                <span className="font-bold text-xs tracking-[0.2em] text-gray-500 uppercase leading-none mt-0.5">GROUP</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-mav-primary font-medium transition-colors">Our Products</a>
            <a href="#" className="text-gray-600 hover:text-mav-primary font-medium transition-colors">Resources</a>
            <a href="#" className="text-gray-600 hover:text-mav-primary font-medium transition-colors">Contact</a>
            <button className="bg-mav-primary text-white px-6 py-2.5 rounded-md font-semibold hover:bg-blue-900 transition-all shadow-sm">
              Schedule a Call
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-mav-primary hover:bg-gray-50">Our Products</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-mav-primary hover:bg-gray-50">Resources</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-mav-primary hover:bg-gray-50">Contact</a>
            <a href="#" className="block w-full text-center mt-4 px-5 py-3 rounded-md font-medium bg-mav-primary text-white">Schedule a Call</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;