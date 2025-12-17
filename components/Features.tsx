import React from 'react';
import { FEATURES } from '../constants';
import { FeatureItem } from '../types';

const FeatureCard: React.FC<{ feature: FeatureItem }> = ({ feature }) => {
  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 py-20 border-t border-gray-100 first:border-t-0 items-center">
      {/* Text Section - Always Left */}
      <div className="flex flex-col items-start order-2 lg:order-1">
        <span className="text-xs font-bold text-gray-900 tracking-widest uppercase mb-3">
          {feature.category}
        </span>
        <h3 className="text-3xl md:text-4xl font-bold text-mav-dark mb-5 leading-tight">
          {feature.title}
        </h3>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light max-w-md">
          {feature.description}
        </p>
        <button className="group inline-flex items-center justify-center px-6 py-2.5 border border-gray-300 rounded-full text-sm font-semibold text-gray-900 hover:border-mav-primary hover:text-mav-primary hover:bg-white transition-all duration-200 bg-transparent">
          {feature.ctaText}
        </button>
      </div>
      
      {/* Image/Card Section - Always Right */}
      <div className="order-1 lg:order-2 w-full">
        <div className="relative rounded-2xl overflow-hidden bg-[#F3F6FC] p-8 md:p-12 aspect-[5/4] group transition-colors hover:bg-blue-50/50">
           {/* Subtle background decoration inside the card */}
           <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
           
           {/* UI Window Effect */}
           <div className="relative h-full w-full bg-white rounded-lg shadow-[0_4px_30px_rgba(0,0,0,0.08)] overflow-hidden transform transition-transform duration-700 ease-out group-hover:-translate-y-2">
             {/* Mock Browser Header */}
             <div className="h-8 bg-white border-b border-gray-100 flex items-center px-4 gap-2">
               <div className="w-2.5 h-2.5 rounded-full bg-gray-200 group-hover:bg-red-300 transition-colors"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-gray-200 group-hover:bg-yellow-300 transition-colors"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-gray-200 group-hover:bg-green-300 transition-colors"></div>
             </div>
             {/* Image content */}
             <div className="h-[calc(100%-32px)] w-full relative">
               <img 
                src={feature.imageUrl} 
                alt={feature.imageAlt}
                className="w-full h-full object-cover object-top"
                loading="lazy"
               />
               {/* Inner Overlay for Depth */}
               <div className="absolute inset-0 ring-1 ring-black/5 pointer-events-none rounded-b-lg"></div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Logos / Social Proof Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 mb-20 border-b border-gray-100 pb-16">
          <h2 className="text-2xl md:text-3xl font-medium text-mav-dark max-w-xl leading-tight text-center lg:text-left">
            Top CRE firms use our AI to streamline their workflow
          </h2>
          
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-12 gap-y-8 opacity-60 grayscale w-full lg:w-auto">
            {/* Logo placeholders styled to look professional */}
            <div className="flex items-center space-x-2">
               <div className="w-6 h-6 bg-gray-800 rounded-sm"></div>
               <span className="text-xl font-bold text-gray-800 tracking-tight">Meridian</span>
            </div>
            
            <div className="flex items-center">
               <span className="text-xl font-serif font-black italic text-gray-800">Cushman</span>
            </div>

            <div className="flex items-center space-x-1">
               <span className="text-2xl font-sans font-bold text-gray-800 tracking-tighter">CBRE</span>
            </div>

            <div className="flex items-center">
               <div className="w-5 h-5 bg-gray-800 rounded-full mr-1"></div>
               <span className="text-xl font-semibold text-gray-800">JLL</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;