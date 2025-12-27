
import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Github, Twitter, Linkedin, MessageSquare } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05070A] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Cpu className="w-6 h-6 text-blue-500" />
              <span className="text-xl font-bold tracking-tighter text-white uppercase">Quantum</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The world's fastest real-time big data engine designed for high-frequency trading, institutional risk, and global market surveillance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/platform" className="hover:text-blue-400 transition-colors">Streaming Engine</Link></li>
              <li><Link to="/platform" className="hover:text-blue-400 transition-colors">Ingestion Layer</Link></li>
              <li><Link to="/platform" className="hover:text-blue-400 transition-colors">Delivery APIs</Link></li>
              <li><Link to="/monitor" className="hover:text-blue-400 transition-colors">Live Health</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Developers</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/docs" className="hover:text-blue-400 transition-colors">Documentation</Link></li>
              <li><Link to="/portal" className="hover:text-blue-400 transition-colors">API Keys</Link></li>
              <li><Link to="/docs" className="hover:text-blue-400 transition-colors">Rate Limits</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Open Source SDKs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/security" className="hover:text-blue-400 transition-colors">Security & Trust</Link></li>
              <li><Link to="/pricing" className="hover:text-blue-400 transition-colors">Pricing Plans</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Sales</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2024 DATA ENGINE – QUANTUM. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span> Systems Operational</span>
            <Link to="/security" className="hover:text-blue-400">SOC2 Type II Certified</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
