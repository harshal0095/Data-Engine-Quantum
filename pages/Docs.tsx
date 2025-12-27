
import React, { useState } from 'react';
import { Terminal, Key, Activity, ShieldAlert, Book, Search, Copy, Check } from 'lucide-react';
import { DocSection } from '../types';

const Docs: React.FC = () => {
  const [activeSection, setActiveSection] = useState<DocSection>(DocSection.AUTH);
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const SidebarItem = ({ section, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveSection(section)}
      className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
        activeSection === section 
          ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 py-8">
          
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="sticky top-32 space-y-1">
              <div className="px-4 mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search docs..." 
                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>
              
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2 mt-6">Guide</h4>
              <SidebarItem section={DocSection.AUTH} label="Authentication" icon={Key} />
              
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2 mt-6">References</h4>
              <SidebarItem section={DocSection.REST} label="REST APIs" icon={Terminal} />
              <SidebarItem section={DocSection.WEBSOCKET} label="WebSockets" icon={Activity} />
              <SidebarItem section={DocSection.LIMITS} label="Rate Limits" icon={ShieldAlert} />
              <SidebarItem section={DocSection.ERRORS} label="Error Codes" icon={Book} />
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 max-w-4xl">
            {activeSection === DocSection.AUTH && (
              <section className="animate-fade-in">
                <h1 className="text-4xl font-bold text-white mb-4">Authentication</h1>
                <p className="text-slate-400 mb-8 text-lg">
                  To access the Quantum Data APIs, you must authenticate your requests using a Bearer Token or an X-API-Key header.
                </p>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4">API Keys</h3>
                    <p className="text-slate-400 mb-4">
                      Obtain your API keys from the <a href="#/portal" className="text-blue-400 hover:underline">Developer Portal</a>. Keep these keys secret and never expose them in client-side code.
                    </p>
                    <div className="relative group">
                      <pre className="mono bg-slate-900 border border-white/5 rounded-xl p-6 overflow-x-auto text-sm text-blue-300">
                        {`curl -X GET "https://api.quantum-engine.io/v1/market/status" \\
  -H "X-API-Key: YOUR_API_KEY"`}
                      </pre>
                      <button 
                        onClick={() => copyToClipboard('X-API-Key: YOUR_API_KEY', 'curl-auth')}
                        className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        {copied === 'curl-auth' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                    <div className="flex items-center text-amber-500 mb-2 font-bold uppercase tracking-widest text-[10px]">
                      <ShieldAlert className="w-4 h-4 mr-2" /> Security Warning
                    </div>
                    <p className="text-sm text-amber-500/80">
                      Standard API keys have full access to your subscription tier. For production, we recommend using Scoped Access Tokens with limited permissions.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === DocSection.REST && (
              <section className="animate-fade-in">
                <h1 className="text-4xl font-bold text-white mb-4">REST APIs</h1>
                <p className="text-slate-400 mb-8 text-lg">
                  Our REST API is organized around REST. All requests are made over HTTPS and return JSON responses.
                </p>

                <div className="space-y-12">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="bg-green-600/20 text-green-400 px-2 py-0.5 rounded text-xs font-bold">GET</span>
                      <code className="text-white font-bold">/v1/assets/quotes/{`{symbol}`}</code>
                    </div>
                    <p className="text-slate-400 mb-4">Retrieve real-time quote for a specific trading symbol.</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-300">Parameters</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="mono text-xs text-blue-400">symbol</span>
                            <span className="text-xs text-slate-500 italic">string / required</span>
                          </div>
                          <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="mono text-xs text-blue-400">venue</span>
                            <span className="text-xs text-slate-500 italic">string / optional</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-300 mb-4">Example Response</h4>
                        <pre className="mono text-[10px] bg-slate-900 p-4 rounded-xl border border-white/5 text-blue-300">
{`{
  "symbol": "BTC-USD",
  "bid": 64231.50,
  "ask": 64232.00,
  "volume_24h": 129402.5,
  "ts": 1715830291000
}`}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeSection === DocSection.WEBSOCKET && (
              <section className="animate-fade-in">
                <h1 className="text-4xl font-bold text-white mb-4">WebSocket Streams</h1>
                <p className="text-slate-400 mb-8 text-lg">
                  For low-latency applications, we recommend using our WebSocket L3 data feed. Streams are segmented by venue and asset class.
                </p>
                <div className="glass p-8 rounded-2xl border-white/5">
                   <h3 className="text-white font-bold mb-4">Connection Endpoint</h3>
                   <code className="block p-4 bg-black/40 rounded-lg text-blue-400 mb-6 font-bold">wss://stream.quantum-engine.io/ws/v1</code>
                   <h4 className="text-sm font-bold text-slate-300 mb-4">Subscription Message</h4>
                   <pre className="mono text-xs bg-slate-900 p-4 rounded-xl text-blue-300">
{`{
  "type": "subscribe",
  "channels": ["ticker", "l2_book"],
  "symbols": ["ETH-USD", "AAPL"]
}`}
                   </pre>
                </div>
              </section>
            )}

            {/* Placeholder for other sections */}
            {[DocSection.LIMITS, DocSection.ERRORS].includes(activeSection) && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                 <Book className="w-16 h-16 text-slate-600 mb-4" />
                 <h2 className="text-xl font-bold text-white">Advanced Documentation</h2>
                 <p className="text-slate-400 max-w-sm mt-2">Detailed technical specifications for {activeSection} are available in the full developer handbook.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Docs;
