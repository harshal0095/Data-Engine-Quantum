
import React from 'react';
import { Layers, Cpu, Radio, Network, Database, Zap } from 'lucide-react';

const Platform: React.FC = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-blue-400 font-bold text-sm tracking-widest uppercase mb-4">System Architecture</h2>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Designed for Performance</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Our multi-layered approach ensures that data is captured, processed, and delivered with surgical precision and absolute reliability.
          </p>
        </div>

        {/* Visual Diagram - Conceptual */}
        <div className="relative mb-32 p-12 glass rounded-3xl overflow-hidden border-blue-500/10">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400 border border-blue-500/20 mb-4 shadow-xl shadow-blue-500/10">
                <Network className="w-10 h-10" />
              </div>
              <span className="font-bold text-white">Ingestion</span>
              <div className="h-12 w-0.5 bg-gradient-to-b from-blue-500/50 to-transparent mt-4"></div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-violet-600/20 rounded-2xl flex items-center justify-center text-violet-400 border border-violet-500/20 mb-4 shadow-xl shadow-violet-500/10">
                <Radio className="w-10 h-10" />
              </div>
              <span className="font-bold text-white">Streaming</span>
              <div className="h-12 w-0.5 bg-gradient-to-b from-violet-500/50 to-transparent mt-4"></div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-emerald-600/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/20 mb-4 shadow-xl shadow-emerald-500/10">
                <Cpu className="w-10 h-10" />
              </div>
              <span className="font-bold text-white">Processing</span>
              <div className="h-12 w-0.5 bg-gradient-to-b from-emerald-500/50 to-transparent mt-4"></div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-amber-600/20 rounded-2xl flex items-center justify-center text-amber-400 border border-amber-500/20 mb-4 shadow-xl shadow-amber-500/10">
                <Layers className="w-10 h-10" />
              </div>
              <span className="font-bold text-white">Delivery</span>
              <div className="h-12 w-0.5 bg-gradient-to-b from-amber-500/50 to-transparent mt-4"></div>
            </div>
          </div>
          
          {/* Connecting Lines (Desktop only) */}
          <div className="hidden md:block absolute top-[64px] left-[calc(12.5%+40px)] right-[calc(12.5%+40px)] h-0.5 bg-gradient-to-r from-blue-500 via-violet-500 via-emerald-500 to-amber-500 opacity-30 -z-10"></div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">Layer 01</div>
              <h3 className="text-3xl font-bold text-white mb-6">The Ingestion Layer</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Capture raw UDP and TCP packets directly from exchange gateways. Our proprietary hardware-accelerated drivers bypass the OS kernel, reducing latency by up to 15μs.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></span>
                  FPGA-ready data normalization
                </li>
                <li className="flex items-start text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></span>
                  Nanosecond-precision PTP timestamping
                </li>
              </ul>
            </div>
            <div className="aspect-video glass rounded-2xl border-white/5 bg-blue-900/5 flex items-center justify-center p-8 overflow-hidden">
               <div className="w-full space-y-4 mono text-[10px] text-blue-300/60">
                  <div className="p-3 border border-blue-500/20 rounded bg-black/40">RX PACKET: 0x4F2A ... SOURCE: NYSE_L3 ... TYPE: BBO_UPDATE</div>
                  <div className="p-3 border border-blue-500/20 rounded bg-black/40">RX PACKET: 0x4F2B ... SOURCE: NASDAQ_Q ... TYPE: TRADE_FILL</div>
                  <div className="p-3 border border-blue-500/20 rounded bg-black/40 animate-pulse">PROCESS_INGEST: MAPPING_TO_FLATBUF... [OK]</div>
                  <div className="p-3 border border-blue-500/20 rounded bg-black/40">EMIT_INTERNAL_BUS: ID_88291... SUCCESS</div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 aspect-video glass rounded-2xl border-white/5 bg-violet-900/5 flex items-center justify-center">
              <Radio className="w-24 h-24 text-violet-500/40 animate-pulse" />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 text-xs font-bold uppercase tracking-wider mb-6">Layer 02</div>
              <h3 className="text-3xl font-bold text-white mb-6">Quantum Streaming Engine</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                The heart of our platform. A distributed, fault-tolerant state machine that manages trillions of data points with no single point of failure.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full mt-2 mr-3 shrink-0"></span>
                  Dynamic message routing based on topic priority
                </li>
                <li className="flex items-start text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full mt-2 mr-3 shrink-0"></span>
                  State snapshots for instant recovery
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6">Layer 03</div>
              <h3 className="text-3xl font-bold text-white mb-6">Intelligent Delivery</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Consume data your way. We offer a unified delivery system supporting REST, WebSockets, gRPC, and direct shared-memory IPC.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 glass rounded-xl border-white/5">
                  <Database className="w-5 h-5 text-emerald-500 mb-2" />
                  <div className="font-bold text-white text-sm">Historical API</div>
                  <div className="text-xs text-slate-500">Retrieval in ms</div>
                </div>
                <div className="p-4 glass rounded-xl border-white/5">
                  <Zap className="w-5 h-5 text-emerald-500 mb-2" />
                  <div className="font-bold text-white text-sm">Live Stream</div>
                  <div className="text-xs text-slate-500">Push-based L3</div>
                </div>
              </div>
            </div>
            <div className="aspect-video glass rounded-2xl border-white/5 bg-emerald-900/5 flex items-center justify-center">
               <div className="text-center">
                  <div className="text-5xl font-black text-white mb-2">99.999%</div>
                  <div className="text-emerald-400 font-bold tracking-widest text-xs uppercase">Availability SLA</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Platform;
