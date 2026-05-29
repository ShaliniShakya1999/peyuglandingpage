import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Gift, Share2 } from 'lucide-react';
import { cn } from '../lib/utils';

const tabs = [
  { id: 'payment', label: 'Smart Payments', icon: Wallet },
  { id: 'cashback', label: 'Cashback Rewards', icon: Gift },
  { id: 'referral', label: 'Referral Hub', icon: Share2 },
];

const AppScreenshots = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section className="py-24 bg-[#090A15] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-bold mb-6">Designed for <span className="text-gradient">Simplicity</span></h2>
          <p className="text-gray-400 text-lg">
            Experience an interface that's not just beautiful, but incredibly easy to use.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-sm">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 relative',
                    isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-tab"
                      className="absolute inset-0 bg-white/10 rounded-xl"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <tab.icon className={cn("w-4 h-4 relative z-10", isActive ? 'text-accent-cyan' : '')} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Screenshot Viewport */}
        <div className="relative w-full max-w-md mx-auto aspect-[1/2] rounded-[2.5rem] border-[6px] border-gray-800 bg-[#12142B] shadow-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 p-6 flex flex-col"
            >
              {activeTab === 'payment' && (
                <div className="flex-1 space-y-6">
                  <div className="w-full h-32 bg-gradient-to-br from-accent-violet to-accent-blue rounded-2xl p-4 flex flex-col justify-end">
                    <p className="text-white/80 text-xs">Wallet Balance</p>
                    <p className="text-2xl font-bold">₹12,450.00</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="aspect-square bg-white/5 rounded-2xl flex items-center justify-center border border-white/10" />
                    ))}
                  </div>
                  <div className="space-y-3">
                    {[1, 2].map((i) => (
                      <div key={i} className="w-full h-16 bg-white/5 rounded-xl border border-white/10" />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'cashback' && (
                <div className="flex-1 space-y-6">
                  <div className="text-center pt-8 pb-4">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-accent-pink to-accent-violet rounded-full flex items-center justify-center mb-4">
                      <Gift className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-violet">₹4,250</p>
                    <p className="text-gray-400 text-sm">Total Earned</p>
                  </div>
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-full h-20 bg-white/5 rounded-2xl border border-white/10 flex items-center px-4 gap-4">
                        <div className="w-12 h-12 rounded-full bg-accent-green/20" />
                        <div className="flex-1">
                          <div className="h-3 w-20 bg-white/20 rounded mb-2" />
                          <div className="h-2 w-12 bg-white/10 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'referral' && (
                <div className="flex-1 space-y-6">
                   <div className="w-full p-6 bg-gradient-to-br from-[#090A15] to-[#12142B] border border-accent-cyan/30 rounded-3xl text-center">
                    <Share2 className="w-12 h-12 text-accent-cyan mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Invite & Earn</h3>
                    <p className="text-sm text-gray-400 mb-6">Earn ₹150 for every friend who joins.</p>
                    <button className="w-full py-3 bg-accent-cyan text-[#090A15] font-bold rounded-xl">Share Link</button>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm font-medium">My Network</span>
                      <span className="text-accent-cyan text-sm">12 Friends</span>
                    </div>
                    <div className="flex gap-2 overflow-hidden">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full bg-white/20 border-2 border-[#12142B]" />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default AppScreenshots;
