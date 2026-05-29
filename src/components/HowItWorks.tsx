import React from 'react';
import { Download, UserPlus, Send, Gift } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  { icon: Download, title: '1. Download App', desc: 'Get PeYug from the Play Store or App Store.', color: 'from-accent-cyan' },
  { icon: UserPlus, title: '2. Create Account', desc: 'Register with your mobile number in seconds.', color: 'from-accent-blue' },
  { icon: Send, title: '3. Start Payments', desc: 'Link your bank and scan any UPI QR to pay.', color: 'from-accent-violet' },
  { icon: Gift, title: '4. Earn Rewards', desc: 'Get cashback on payments and refer friends.', color: 'from-accent-pink' }
];

const HowItWorks = () => {
  return (
    <section className="py-24 relative bg-[#12142B]/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">Start in <span className="text-gradient">4 Simple Steps</span></h2>
          <p className="text-gray-400 text-lg">
            No long forms. No waiting periods. Set up your PeYug account instantly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-pink opacity-20" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative text-center z-10"
            >
              <div className={`w-24 h-24 mx-auto bg-gradient-to-br ${step.color} to-[#090A15] p-0.5 rounded-3xl mb-6 shadow-xl`}>
                <div className="w-full h-full bg-[#090A15] rounded-[22px] flex items-center justify-center border border-white/10">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
