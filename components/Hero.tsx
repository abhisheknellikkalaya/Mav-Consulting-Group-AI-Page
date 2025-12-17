import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-mav-dark mb-6 leading-tight">
          AI powered features built for <br className="hidden md:block" />
          modern CRE teams
        </h1>

        <p className="mt-6 text-xl text-gray-500 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          Your team jumps between tools, documents, and notes all day. Our AI features pull everything into the CRM and keep it updated automatically.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group relative inline-flex items-center justify-center px-8 py-3.5 text-lg font-semibold text-white transition-all duration-200 bg-mav-primary rounded-md hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-mav-primary">
            See how it works
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;