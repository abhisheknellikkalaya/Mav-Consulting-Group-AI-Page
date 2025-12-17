import React, { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { CALCULATOR_ITEMS } from '../constants';

const SavingsCalculator: React.FC = () => {
  const [teamSize, setTeamSize] = useState<number>(10);
  const [selectedTools, setSelectedTools] = useState<Set<string>>(
    new Set(CALCULATOR_ITEMS.map(i => i.id))
  );

  const toggleTool = (id: string) => {
    const newSelected = new Set(selectedTools);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTools(newSelected);
  };

  const calculateSavings = useMemo(() => {
    let totalPerUser = 0;
    CALCULATOR_ITEMS.forEach(item => {
      if (selectedTools.has(item.id)) {
        totalPerUser += item.monthlyValuePerUser;
      }
    });
    
    const monthly = totalPerUser * teamSize;
    const annual = monthly * 12;

    return { monthly, annual };
  }, [teamSize, selectedTools]);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-mav-dark mb-4 max-w-3xl leading-tight">
            How much can you save by consolidating your tools?
          </h2>
          <a href="#" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-lg">
            Get started <ArrowRight className="ml-1 w-5 h-5" />
          </a>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            
            {/* Top Section: Checkboxes */}
            <div className="p-8 md:p-10">
              <h3 className="text-lg font-bold text-gray-900 mb-8">Select AI features</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
                {CALCULATOR_ITEMS.map((item) => (
                  <label 
                    key={item.id} 
                    className="flex items-center cursor-pointer group"
                  >
                    <div className="relative flex items-center justify-center w-5 h-5 mr-3">
                      <input
                        type="checkbox"
                        className="peer appearance-none w-5 h-5 border border-gray-300 rounded bg-white checked:bg-mav-primary checked:border-mav-primary transition-colors cursor-pointer"
                        checked={selectedTools.has(item.id)}
                        onChange={() => toggleTool(item.id)}
                      />
                      <svg
                        className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className="text-gray-900 font-medium group-hover:text-mav-primary transition-colors">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Bottom Section: Inputs & Results */}
            <div className="bg-gray-50 p-8 md:p-10 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-end">
                
                {/* Team Size */}
                <div className="w-full">
                  <label htmlFor="team-size" className="block text-base font-medium text-gray-900 mb-2">Team size</label>
                  <div className="relative">
                    <input
                      type="number"
                      id="team-size"
                      min="1"
                      max="1000"
                      value={teamSize}
                      onChange={(e) => setTeamSize(Math.max(1, parseInt(e.target.value) || 0))}
                      className="block w-full px-4 py-4 text-3xl font-bold text-gray-900 bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-mav-primary focus:border-mav-primary outline-none shadow-sm"
                    />
                    {/* Minimal custom spinner arrows could be added here if needed, but keeping it clean like reference */}
                    <div className="absolute inset-y-0 right-0 flex flex-col border-l border-gray-200">
                        <button 
                            className="flex-1 px-2 hover:bg-gray-100 text-gray-500 rounded-tr-md"
                            onClick={() => setTeamSize(prev => prev + 1)}
                        >
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 0.5L9.33013 5.75H0.669873L5 0.5Z" fill="currentColor"/></svg>
                        </button>
                        <button 
                            className="flex-1 px-2 hover:bg-gray-100 text-gray-500 border-t border-gray-200 rounded-br-md"
                            onClick={() => setTeamSize(prev => Math.max(1, prev - 1))}
                        >
                             <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 5.5L0.669873 0.25L9.33013 0.25L5 5.5Z" fill="currentColor"/></svg>
                        </button>
                    </div>
                  </div>
                </div>

                {/* Monthly Savings */}
                <div>
                  <p className="text-base font-medium text-gray-900 mb-2">Monthly savings</p>
                  <p className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                    ${calculateSavings.monthly.toLocaleString()}
                  </p>
                </div>
                
                {/* Annual Savings */}
                <div>
                  <p className="text-base font-medium text-gray-900 mb-2">Annual savings</p>
                  <p className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                    ${calculateSavings.annual.toLocaleString()}
                  </p>
                </div>

              </div>
            </div>
            
        </div>
      </div>
    </section>
  );
};

export default SavingsCalculator;