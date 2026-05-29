import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyChoose = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#090A15]">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent-violet/10 blur-[120px] rounded-full mix-blend-screen -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-violet to-accent-blue">PeYug</span> is Better</h2>
          <p className="text-gray-400 text-lg">
            See how we compare to traditional banking and older payment apps.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 justify-center items-stretch max-w-5xl mx-auto">
          {/* Traditional Banks */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 glass-card rounded-3xl p-8 border-gray-800/50 bg-white/5"
          >
            <h3 className="text-xl font-bold text-gray-400 mb-6 text-center">Others</h3>
            <ul className="space-y-6">
              {[
                'High transaction failure rates',
                'No real cashback, only useless coupons',
                'Zero referral earning benefits',
                'Delayed bank settlements',
                'Clunky, outdated user interface',
                'Hidden charges on services'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-gray-400">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* PeYug */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative rounded-3xl p-8 bg-gradient-to-b from-[#1a1c36] to-[#090A15] border border-accent-cyan/30 shadow-[0_0_40px_rgba(6,182,212,0.15)] transform lg:-translate-y-4"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />
            
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-2xl font-bold">Pe<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-blue">Yug</span></span>
            </div>
            
            <ul className="space-y-6">
              {[
                '99.9% success rate on transactions',
                'Guaranteed real cash rewards',
                'High-paying direct referral commissions',
                'Instant 24/7 bank settlements',
                'Premium, fluid, and modern UI',
                '100% transparent, zero hidden fees'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-green shrink-0 mt-0.5" />
                  <span className="text-white font-medium">{text}</span>
                </li>
              ))}
            </ul>
            
            <button className="w-full mt-8 py-4 bg-gradient-to-r from-accent-violet to-accent-blue rounded-xl font-bold hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-shadow">
              Switch to PeYug
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
