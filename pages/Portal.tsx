
import React, { useState } from 'react';
import { Key, Plus, Trash2, Eye, EyeOff, BarChart, Settings, Layout, Layers, ShieldAlert } from 'lucide-react';

const Portal: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [keys, setKeys] = useState([
    { id: '1', name: 'Production - Trading Bot', key: 'pk_live_4920...3k29', created: '2024-03-12', status: 'active' },
    { id: '2', name: 'Staging - Testing', key: 'pk_test_8821...9s01', created: '2024-05-01', status: 'active' }
  ]);
  const [showKey, setShowKey] = useState<string | null>(null);

  const toggleKeyVisibility = (id: string) => {
    setShowKey(showKey === id ? null : id);
  };

  const deleteKey = (id: string) => {
    setKeys(keys.filter(k => k.id !== id));
  };

  if (!isLoggedIn) {
    return (
      <div className="pt-32 pb-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full glass p-10 rounded-3xl border-white/5">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400 mb-8">Login to your developer dashboard.</p>
          <div className="space-y-4 mb-6">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500/50"
              defaultValue="developer@quantum-labs.io"
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500/50"
              defaultValue="password123"
            />
          </div>
          <button 
            onClick={() => setIsLoggedIn(true)}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20"
          >
            Sign In
          </button>
          <div className="mt-6 text-center text-sm text-slate-500">
            Don't have an account? <a href="#" className="text-blue-400 hover:underline">Request Access</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 py-8">
        
        {/* Portal Nav */}
        <aside className="w-full lg:w-64 shrink-0 space-y-1 overflow-x-auto lg:overflow-visible flex lg:flex-col items-center lg:items-stretch pb-4 lg:pb-0">
          <div className="hidden lg:flex p-4 mb-4 glass rounded-2xl border-white/5 items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0">QD</div>
            <div className="truncate">
              <div className="text-xs font-bold text-white truncate">Quantum Dev</div>
              <div className="text-[10px] text-slate-500 truncate">dev@quantum.io</div>
            </div>
          </div>
          
          <div className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-1 w-full">
            <button className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-blue-600/10 text-blue-400 font-bold border border-blue-500/20 whitespace-nowrap">
              <Key className="w-4 h-4" /> <span className="hidden sm:inline">API Keys</span>
            </button>
            <button className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap">
              <BarChart className="w-4 h-4" /> <span className="hidden sm:inline">Analytics</span>
            </button>
            <button className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap">
              <Layout className="w-4 h-4" /> <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap">
              <Settings className="w-4 h-4" /> <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </aside>

        {/* Portal Content */}
        <main className="flex-1 min-w-0">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white">API Keys</h1>
              <p className="text-slate-400">Manage your credentials to access the Quantum Engine.</p>
            </div>
            
            <div className="relative">
              <button 
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                className="w-full md:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all flex items-center justify-center text-sm shadow-lg shadow-blue-500/20"
              >
                <Plus className="w-4 h-4 mr-2" /> Create New Key
              </button>
              
              {showTooltip && (
                <div className="absolute top-full right-0 mt-3 w-64 glass p-4 rounded-xl border border-white/10 shadow-2xl z-20 animate-fade-in hidden sm:block">
                  <div className="flex items-start space-x-3">
                    <div className="p-1.5 bg-amber-500/20 rounded text-amber-500">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-1">Key Generation Info</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        Generates a new production credential. <span className="text-amber-400 font-bold">Warning:</span> Keys are only shown once. Exposure leads to potential data breaches.
                      </p>
                    </div>
                  </div>
                  <div className="absolute -top-1 right-10 w-2 h-2 glass border-l border-t border-white/10 rotate-45"></div>
                </div>
              )}
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              { label: 'Total Requests (24h)', value: '1.2M', trend: '+12%', icon: ActivityIcon },
              { label: 'Latency (Avg)', value: '42μs', trend: '-2μs', icon: ZapIcon },
              { label: 'Success Rate', value: '99.98%', trend: 'Stable', icon: CheckCircleIcon }
            ].map((stat, i) => (
              <div key={i} className="glass p-6 rounded-2xl border-white/5">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
                  <stat.icon className="w-4 h-4 text-blue-500" />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-[10px] mt-1 text-emerald-500 font-bold">{stat.trend}</div>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Name</th>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Secret Key</th>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Created</th>
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {keys.map((key) => (
                    <tr key={key.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="p-4 text-white font-medium whitespace-nowrap">{key.name}</td>
                      <td className="p-4 font-mono text-blue-400 whitespace-nowrap">
                        {showKey === key.id ? key.key : '••••••••••••••••••••'}
                      </td>
                      <td className="p-4 text-slate-500 whitespace-nowrap">{key.created}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end space-x-2">
                          <button 
                            onClick={() => toggleKeyVisibility(key.id)}
                            className="p-1.5 hover:bg-white/5 rounded text-slate-400 transition-colors"
                          >
                            {showKey === key.id ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                          <button 
                            onClick={() => deleteKey(key.id)}
                            className="p-1.5 hover:bg-red-500/10 rounded text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const ActivityIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>;
const ZapIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const CheckCircleIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>;

export default Portal;
