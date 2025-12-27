
import React, { useState } from 'react';
import { Mail, MessageSquare, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Get in touch with our <span className="text-quantum">Solutions Team</span>
            </h1>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              Whether you're looking for enterprise pricing, a technical deep-dive, or a custom proof-of-concept, we're here to help you scale your data infrastructure.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-blue-600/10 rounded-xl text-blue-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Sales Inquiries</h4>
                  <p className="text-slate-400">sales@quantum-engine.io</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-violet-600/10 rounded-xl text-violet-500">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Developer Support</h4>
                  <p className="text-slate-400">support@quantum-engine.io</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-emerald-600/10 rounded-xl text-emerald-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Global Headquarters</h4>
                  <p className="text-slate-400">Financial District, New York, NY</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            {submitted ? (
              <div className="glass p-12 rounded-3xl border-emerald-500/20 text-center flex flex-col items-center animate-fade-in">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mb-8">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Message Received</h3>
                <p className="text-slate-400 mb-8 max-w-xs mx-auto">
                  A solution architect will reach out to you within 24 hours to discuss your project.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 bg-white/5 hover:bg-white/10 text-slate-300 font-bold rounded-xl transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="glass p-10 rounded-3xl border-white/5">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Full Name</label>
                      <input required type="text" placeholder="John Doe" className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Company</label>
                      <input required type="text" placeholder="Venture Quant Ltd" className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500/50" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Business Email</label>
                    <input required type="email" placeholder="john@company.io" className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Message</label>
                    <textarea required rows={4} placeholder="How can we help you?" className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500/50 resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center">
                    Send Inquiry <Send className="ml-2 w-5 h-5" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
