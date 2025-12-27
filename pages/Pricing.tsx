
import React from 'react';
import { Check, X } from 'lucide-react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Pricing for Every Scale</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            From experimental quantitative research to global institutional infrastructure. No hidden fees, clear SLAs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {PRICING_PLANS.map((plan, i) => (
            <div key={i} className={`relative flex flex-col p-8 rounded-3xl border transition-all hover:translate-y-[-8px] ${plan.highlighted ? 'glass border-blue-500 shadow-2xl shadow-blue-500/10' : 'bg-slate-900/40 border-white/5'}`}>
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-blue-600 rounded-full text-[10px] font-black text-white uppercase tracking-widest">Most Popular</div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-slate-400 mb-6">{plan.description}</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-500 text-sm">{plan.period}</span>
                </div>
              </div>
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-500 mr-3 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlighted ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="glass rounded-3xl border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="p-6 text-slate-400 text-sm font-bold uppercase tracking-widest">Features</th>
                  <th className="p-6 text-white font-bold">Starter</th>
                  <th className="p-6 text-blue-400 font-bold">Pro</th>
                  <th className="p-6 text-amber-500 font-bold">Enterprise</th>
                </tr>
              </thead>
              <tbody className="text-sm text-slate-300">
                {[
                  { name: 'Max Requests / Day', starter: '10k', pro: '1M', enterprise: 'Unlimited' },
                  { name: 'WebSocket Concurrency', starter: '1', pro: '10', enterprise: 'Unlimited' },
                  { name: 'Dedicated Support', starter: false, pro: true, enterprise: '24/7 Priority' },
                  { name: 'L1 Direct Fiber', starter: false, pro: false, enterprise: true },
                  { name: 'Custom Data Exports', starter: false, pro: 'Monthly', enterprise: 'On-Demand' },
                  { name: 'SSO / SAML', starter: false, pro: true, enterprise: true }
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-6 font-medium text-slate-400 whitespace-nowrap">{row.name}</td>
                    <td className="p-6">
                      {typeof row.starter === 'boolean' ? (row.starter ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-slate-700" />) : row.starter}
                    </td>
                    <td className="p-6">
                      {typeof row.pro === 'boolean' ? (row.pro ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-slate-700" />) : row.pro}
                    </td>
                    <td className="p-6">
                      {typeof row.enterprise === 'boolean' ? (row.enterprise ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-slate-700" />) : row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
