import React from 'react';
import { ArrowRight, Apple, PlaySquare } from 'lucide-react';
import { motion } from 'framer-motion';

const FinalCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#090A15] via-[#12142B] to-[#090A15]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent-violet/30 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Shine effect */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
            Start Your <span className="text-gradient">Digital Finance</span> Journey Today
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join millions of users who are already saving money, earning rewards, and making secure payments every single day.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-accent-violet to-accent-blue text-white rounded-2xl font-bold text-lg hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all transform hover:-translate-y-1">
              <PlaySquare className="w-6 h-6" />
              <div>
                <div className="text-[10px] leading-none text-white/80 font-normal">GET IT ON</div>
                <div className="leading-tight">Google Play</div>
              </div>
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white text-[#090A15] rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <Apple className="w-6 h-6" />
              <div>
                <div className="text-[10px] leading-none text-gray-500 font-normal">Download on the</div>
                <div className="leading-tight">App Store</div>
              </div>
            </button>
          </div>
          
          <p className="mt-8 text-sm text-gray-500 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            Over 10,000+ downloads today
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
