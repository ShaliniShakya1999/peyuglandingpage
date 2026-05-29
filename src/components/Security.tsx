import React from 'react';
import { ShieldCheck, Lock, Key, Server } from 'lucide-react';
import { motion } from 'framer-motion';

const Security = () => {
  return (
    <section id="security" className="py-24 bg-[#090A15] relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGg0MHYxSDB6bTAgNDBoMXYtNDBoLTEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz4KPC9zdmc+')] opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
          <div className="order-2 lg:order-1 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-green/20 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative">
              <div className="w-48 h-48 mx-auto bg-gradient-to-br from-gray-800 to-[#090A15] rounded-3xl border border-gray-700 shadow-2xl flex items-center justify-center animate-float relative z-20">
                <ShieldCheck className="w-24 h-24 text-accent-green" />
              </div>
              
              <div className="absolute top-1/2 -left-4 -translate-y-1/2 bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-3 animate-pulse-glow z-10">
                <Lock className="w-6 h-6 text-accent-cyan" />
                <div className="hidden sm:block text-sm font-bold">256-bit SSL</div>
              </div>
              
              <div className="absolute top-1/2 -right-4 -translate-y-1/2 bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-3 animate-pulse-glow z-10" style={{ animationDelay: '1s' }}>
                <Key className="w-6 h-6 text-accent-violet" />
                <div className="hidden sm:block text-sm font-bold">PCI-DSS Compliant</div>
              </div>
            </div>
          </div>
          
          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-bold mb-6">Bank-Grade <span className="text-accent-green">Security</span></h2>
            <p className="text-gray-400 text-lg mb-8">
              Your money and data are protected by the highest level of security standards. We operate under RBI guidelines with absolute data privacy.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Lock, title: 'End-to-End Encryption', desc: 'All your personal data and transaction details are encrypted with 256-bit AES technology.' },
                { icon: ShieldCheck, title: 'Fraud Protection', desc: 'Real-time AI monitoring blocks suspicious transactions instantly to keep you safe.' },
                { icon: Server, title: 'Zero Data Sharing', desc: 'We never sell or share your data with third-party advertisers. Your data stays yours.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                  <div className="w-12 h-12 rounded-xl bg-accent-green/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-accent-green" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Security;
