
import React, { useState, useEffect, useRef } from 'react';
import { Activity, Server, Database, Globe, AlertCircle, CheckCircle2 } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const generateMockData = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    time: i,
    latency: Math.random() * 20 + 30,
    throughput: Math.random() * 500 + 800
  }));
};

const Monitor: React.FC = () => {
  const [data, setData] = useState(generateMockData(30));
  const [logs, setLogs] = useState<{ id: number; time: string; event: string; status: 'ok' | 'warn' }[]>([]);
  const logCounter = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1), {
          time: prev[prev.length - 1].time + 1,
          latency: Math.random() * 15 + 35,
          throughput: Math.random() * 400 + 850
        }];
        return newData;
      });

      const events = [
        'BBO_UPDATE NYSE:AAPL', 'ORDER_MATCH CME:ES', 'TRADE_EXEC NASDAQ:TSLA', 
        'HEARTBEAT_ACK EU-WEST-1', 'INGEST_SYNC OK', 'WS_PUSH_ACTIVE'
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      const now = new Date().toLocaleTimeString();
      
      setLogs(prev => [
        { id: logCounter.current++, time: now, event, status: Math.random() > 0.95 ? 'warn' : 'ok' },
        ...prev.slice(0, 9)
      ]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-[#05070A]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center">
              <Activity className="w-8 h-8 mr-3 text-emerald-500" /> Live Platform Health
            </h1>
            <p className="text-slate-400 mt-1">Real-time status of the Quantum Processing Engine across global clusters.</p>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
              <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
              ALL SYSTEMS STABLE
            </div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Last Updated: Just Now</div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Avg Latency', value: '38.2μs', icon: Activity, color: 'text-blue-400' },
            { label: 'Ingest Rate', value: '1.42M/s', icon: Server, color: 'text-violet-400' },
            { label: 'Global Load', value: '24%', icon: Globe, color: 'text-emerald-400' },
            { label: 'Cache Hits', value: '99.8%', icon: Database, color: 'text-amber-400' }
          ].map((stat, i) => (
            <div key={i} className="glass p-6 rounded-2xl border-white/5">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="mt-2 flex items-center text-[10px] text-emerald-500 font-bold">
                <CheckCircle2 className="w-3 h-3 mr-1" /> OPTIMAL PERFORMANCE
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <div className="lg:col-span-2 glass p-8 rounded-2xl border-white/5">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-bold text-white">System Dynamics</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Latency</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Throughput</span>
                </div>
              </div>
            </div>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" hide />
                  <YAxis 
                    yAxisId="left"
                    domain={[0, 100]} 
                    stroke="#475569" 
                    fontSize={10} 
                    tickFormatter={(v) => `${v}μs`} 
                    label={{ value: 'Latency', angle: -90, position: 'insideLeft', fill: '#475569', fontSize: 10, offset: 0 }}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    domain={[0, 2000]} 
                    stroke="#10b981" 
                    fontSize={10} 
                    tickFormatter={(v) => `${v}k`}
                    label={{ value: 'Events/s', angle: 90, position: 'insideRight', fill: '#10b981', fontSize: 10, offset: 0 }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
                    itemStyle={{ padding: '2px 0' }}
                    cursor={{ stroke: '#334155', strokeWidth: 1 }}
                  />
                  <Area 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="latency" 
                    name="Latency (μs)"
                    stroke="#3b82f6" 
                    fillOpacity={1} 
                    fill="url(#colorLatency)" 
                    strokeWidth={2} 
                    isAnimationActive={false}
                  />
                  <Area 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="throughput" 
                    name="Throughput (k/s)"
                    stroke="#10b981" 
                    fillOpacity={1} 
                    fill="url(#colorThroughput)" 
                    strokeWidth={2} 
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Real-time Logs */}
          <div className="lg:col-span-1 glass p-8 rounded-2xl border-white/5 flex flex-col">
            <h3 className="text-lg font-bold text-white mb-6">Live Event Stream</h3>
            <div className="flex-1 space-y-4 overflow-hidden">
              {logs.map((log) => (
                <div key={log.id} className="flex items-start space-x-3 text-xs animate-slide-in">
                  <span className="text-slate-500 font-medium shrink-0">{log.time}</span>
                  <div className="flex-1 mono truncate text-slate-300">
                    <span className={log.status === 'warn' ? 'text-amber-400 font-bold' : 'text-blue-400 font-bold'}>
                      [{log.status === 'warn' ? 'WARN' : 'INFO'}]
                    </span> {log.event}
                  </div>
                  {log.status === 'warn' ? <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/5">
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-400 rounded-lg transition-colors text-center">
                View Detailed CloudWatch Logs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Monitor;
