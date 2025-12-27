
import React, { useState } from 'react';
import { Activity, Database, ShieldAlert, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { USE_CASES } from '../constants';

const UseCases: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  const icons: Record<string, any> = {
    Activity: Activity,
    Database: Database,
    ShieldAlert: ShieldAlert,
    Eye: Eye
  };

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Enterprise Solutions</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Discover how global leaders across the financial sector utilize Quantum to solve their most demanding data challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {USE_CASES.map((uc) => {
            const Icon = icons[uc.icon];
            const isExpanded = expanded === uc.id;

            return (
              <div 
                key={uc.id} 
                className={`glass rounded-3xl border-white/5 transition-all duration-500 overflow-hidden ${isExpanded ? 'ring-2 ring-blue-500/50 scale-[1.02]' : 'hover:border-blue-500/30'}`}
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-4 rounded-2xl ${isExpanded ? 'bg-blue-600' : 'bg-blue-600/10'} transition-colors`}>
                      <Icon className={`w-8 h-8 ${isExpanded ? 'text-white' : 'text-blue-500'}`} />
                    </div>
                    <button 
                      onClick={() => setExpanded(isExpanded ? null : uc.id)}
                      className="p-2 bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors"
                    >
                      {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                    </button>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{uc.title}</h3>
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {uc.description}
                  </p>
                  
                  <div className={`transition-all duration-500 ${isExpanded ? 'max-h-[500px] opacity-100 mt-8 pt-8 border-t border-white/5' : 'max-h-0 opacity-0'}`}>
                    <h4 className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mb-4">Implementation Details</h4>
                    <p className="text-slate-300 leading-relaxed mb-8">
                      {uc.fullContent}
                    </p>
                    <div className="flex gap-4">
                      <button className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg text-sm">Download Case Study</button>
                      <button className="px-6 py-2.5 bg-white/5 text-slate-300 font-bold rounded-lg text-sm border border-white/5">Request PoC</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UseCases;
