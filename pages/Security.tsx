
import React from 'react';
import { Shield, Lock, FileText, CheckCircle, Users, Zap } from 'lucide-react';

const Security: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <h2 className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-4">Trust Center</h2>
          <h1 className="text-4xl font-bold text-white mb-6">Security is Our Foundational Layer</h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            We understand that financial data is sensitive. Our infrastructure is built from the ground up to meet the rigorous security demands of the world's largest banks and hedge funds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="p-8 glass rounded-3xl border-white/5">
             <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 mb-6">
                <Shield className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-white mb-4">SOC2 Type II</h3>
             <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Our platform undergoes annual independent audits to ensure we maintain the highest standards of data security, availability, and processing integrity.
             </p>
             <button className="text-blue-400 text-sm font-bold flex items-center hover:underline">
                Request Report <FileText className="ml-2 w-4 h-4" />
             </button>
          </div>

          <div className="p-8 glass rounded-3xl border-white/5">
             <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 mb-6">
                <Lock className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-white mb-4">End-to-End Encryption</h3>
             <p className="text-slate-400 text-sm leading-relaxed mb-6">
                All data in transit is encrypted using TLS 1.3 with AES-256-GCM. Data at rest is protected with FIPS 140-2 validated hardware security modules.
             </p>
             <span className="text-emerald-500 text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded">Always On</span>
          </div>

          <div className="p-8 glass rounded-3xl border-white/5">
             <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 mb-6">
                <Users className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-white mb-4">RBAC & IAM</h3>
             <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Granular role-based access control allows you to define exactly who can see which streams and generate API keys with scoped permissions.
             </p>
             <span className="text-amber-500 text-[10px] font-black uppercase tracking-widest bg-amber-500/10 px-2 py-1 rounded">Enterprise Ready</span>
          </div>
        </div>

        <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-12">
           <h3 className="text-2xl font-bold text-white mb-8 text-center">Our Compliance Framework</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: 'GDPR', status: 'Compliant' },
                { name: 'CCPA', status: 'Compliant' },
                { name: 'FINRA', status: 'Audit Ready' },
                { name: 'ISO 27001', status: 'Certified' }
              ].map((item, i) => (
                <div key={i} className="text-center p-4">
                  <div className="text-white font-bold mb-2">{item.name}</div>
                  <div className="flex items-center justify-center text-xs font-bold text-emerald-400">
                    <CheckCircle className="w-3 h-3 mr-1.5" /> {item.status}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Security;
