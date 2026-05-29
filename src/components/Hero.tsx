import React from 'react';
import { ArrowRight, Shield, Zap, CheckCircle2, QrCode, Wallet, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-violet via-accent-cyan to-accent-blue blur-[100px] rounded-full mix-blend-screen" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
                <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
                <span className="text-sm font-medium text-gray-300">RBI Compliant & Secure Platform</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                The New Era of <br />
                <span className="text-gradient">Digital Payments</span>
              </h1>
              
              <p className="mt-6 text-xl text-gray-400 max-w-lg leading-relaxed">
                Experience ultra-fast UPI payments, unlimited cashback, referral rewards, and smart banking—all in one secure app.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-violet to-accent-blue text-white rounded-2xl font-bold text-lg hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all transform hover:-translate-y-1">
                Download App
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-2xl font-bold text-lg transition-all backdrop-blur-md">
                Get Started
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex items-center gap-6 pt-8 text-gray-400 text-sm font-medium"
            >
              <div className="flex items-center gap-2"><Shield className="w-5 h-5 text-accent-green" /> 100% Secure</div>
              <div className="flex items-center gap-2"><Zap className="w-5 h-5 text-accent-cyan" /> Lightning Fast</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-accent-blue" /> Trusted by 10M+</div>
            </motion.div>
          </div>

          {/* Right Content - CSS Interactive Phone Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-[340px] mx-auto"
          >
            {/* Phone Frame */}
            <div className="relative z-10 w-full aspect-[1/2.1] bg-[#090A15] border-[8px] border-gray-800 rounded-[3rem] shadow-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              {/* Top Notch */}
              <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
                <div className="w-24 h-5 bg-gray-800 rounded-b-2xl" />
              </div>
              
              {/* App Interface UI */}
              <div className="h-full w-full bg-[#12142B] flex flex-col pt-12 pb-6 px-5 relative overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-violet to-accent-pink p-0.5">
                      <div className="w-full h-full bg-[#090A15] rounded-full border border-white/20" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Welcome back,</p>
                      <p className="text-sm font-bold">Rahul Sharma</p>
                    </div>
                  </div>
                  <QrCode className="w-6 h-6 text-gray-300" />
                </div>
                
                {/* Card */}
                <div className="w-full h-40 rounded-2xl bg-gradient-to-br from-accent-violet via-accent-blue to-accent-cyan p-5 relative overflow-hidden mb-6 shadow-lg transform transition-transform hover:scale-105 cursor-pointer">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 blur-2xl rounded-full" />
                  <p className="text-white/80 text-sm font-medium">Available Balance</p>
                  <p className="text-3xl font-bold text-white mt-1 flex items-center">
                    <IndianRupee className="w-6 h-6 mr-1" /> 45,250.00
                  </p>
                  <div className="absolute bottom-5 left-5 text-white/80 text-xs font-mono">**** **** **** 8421</div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  {[
                    { icon: QrCode, label: 'Scan' },
                    { icon: ArrowRight, label: 'To Bank' },
                    { icon: Wallet, label: 'Wallet' },
                    { icon: IndianRupee, label: 'Loans' }
                  ].map((action, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                        <action.icon className="w-5 h-5 text-accent-cyan" />
                      </div>
                      <span className="text-[10px] text-gray-400 group-hover:text-white transition-colors">{action.label}</span>
                    </div>
                  ))}
                </div>
                
                {/* Recent Activity Mock */}
                <div className="flex-1 bg-[#090A15] rounded-t-3xl -mx-5 px-5 pt-5 border-t border-white/5">
                  <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-5" />
                  <p className="text-xs font-bold text-gray-400 mb-4">Recent Activity</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent-green/20 flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5 text-accent-green" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Cashback Earned</p>
                          <p className="text-xs text-gray-500">Just now</p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-accent-green">+₹150</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -right-12 top-20 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl animate-float shadow-xl z-20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-green/20 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-accent-green" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Payment Sent</p>
                  <p className="text-sm font-bold">₹1,500.00</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-16 bottom-32 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl animate-float shadow-xl z-20" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-violet/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-accent-violet" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Cashback Won</p>
                  <p className="text-sm font-bold text-accent-cyan">+₹50.00</p>
                </div>
              </div>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
