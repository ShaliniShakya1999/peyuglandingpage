import React from 'react';
import { Users, CreditCard, Gift, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Total Users', value: '10M+', icon: Users, color: 'text-accent-blue' },
  { label: 'Transactions', value: '100M+', icon: CreditCard, color: 'text-accent-violet' },
  { label: 'Cashback Given', value: '₹50Cr+', icon: Gift, color: 'text-accent-cyan' },
  { label: 'Active Referrals', value: '500k+', icon: Share2, color: 'text-accent-green' },
];

const Stats = () => {
  return (
    <section className="py-12 border-y border-white/5 bg-[#12142B]/50 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">{stat.value}</h3>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
