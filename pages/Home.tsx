
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Zap, Shield, Globe } from 'lucide-react';
import { METRICS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="relative pt-20">
      {/* Hero Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1000px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[300px] sm:w-[800px] h-[300px] sm:h-[800px] bg-blue-600/10 rounded-full blur-[80px] sm:blur-[120px] animate-pulse-subtle"></div>
        <div className="absolute top-[40%] left-[10%] w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-emerald-500/5 rounded-full blur-[60px] sm:blur-[100px]"></div>
        <div className="absolute top-[10%] right-[10%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-violet-600/10 rounded-full blur-[60px] sm:blur-[100px]"></div>
        
        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      {/* Hero Section */}
      <section className="pt-16 sm:pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full glass border border-blue-500/20 text-blue-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Quantum v3.2 Engine Now Live
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 leading-[1.2] sm:leading-[1.1]">
            Powering the Future of <br className="hidden sm:block" />
            <span className="text-quantum">Financial Intelligence</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed px-2">
            A specialized real-time big data engine engineered for ultra-low latency, high-throughput financial environments. Process millions of events per second with microsecond precision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
            <Link to="/docs" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center">
              View API Docs <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 glass text-white font-bold rounded-xl hover:bg-white/5 transition-all flex items-center justify-center">
              Request API Access
            </Link>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-12 sm:py-20 border-y border-white/5 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 sm:gap-8">
            {METRICS.map((metric, idx) => (
              <div key={idx} className="text-center group">
                <div className="text-2xl sm:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">{metric.value}</div>
                <div className="text-[10px] sm:text-sm font-semibold text-blue-400 mb-1 uppercase tracking-wider">{metric.label}</div>
                <div className="text-[10px] sm:text-xs text-slate-500">{metric.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            <div className="glass p-8 rounded-2xl border-white/5 hover:border-blue-500/30 transition-all group">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 text-blue-500 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Zero-Copy Ingestion</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Direct-to-wire memory mapping ensures the lowest possible overhead between market arrival and processing logic.
              </p>
            </div>
            <div className="glass p-8 rounded-2xl border-white/5 hover:border-violet-500/30 transition-all group">
              <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center mb-6 text-violet-500 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Atomic Multi-Tenancy</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Securely isolate datasets and compute resources while maintaining shared-nothing architecture performance.
              </p>
            </div>
            <div className="glass p-8 rounded-2xl border-white/5 hover:border-emerald-500/30 transition-all group md:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 text-emerald-500 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Global Replication</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Sync high-frequency data across NY4, LD4, and TY3 data centers with automated conflict resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="quantum-gradient rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div className="max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to upgrade your data stack?</h2>
                <p className="text-white/80">Join over 250+ institutional firms leveraging Quantum to gain a competitive edge in global markets.</p>
              </div>
              <Link to="/portal" className="w-full sm:w-auto px-8 py-4 bg-white text-blue-900 font-bold rounded-xl hover:bg-slate-100 transition-all flex items-center justify-center">
                Create Free Account <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
